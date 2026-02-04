import BloodRequest from '../models/BloodRequest.js';

// @desc    Create Blood Request
// @route   POST /api/blood-requests
// @access  Private
export const createBloodRequest = async (req, res) => {
    try {
        const bloodRequest = new BloodRequest({
            requesterId: req.user._id,
            ...req.body
        });
        const createdRequest = await bloodRequest.save();
        res.status(201).json(createdRequest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all active requests (Filtered by city/group optional)
// @route   GET /api/blood-requests
// @access  Public
export const getBloodRequests = async (req, res) => {
    try {
        const { city, bloodGroup } = req.query;
        let query = { status: 'open' };

        if (bloodGroup) query.bloodGroup = bloodGroup;
        if (city) query['location.city'] = { $regex: city, $options: 'i' };

        const requests = await BloodRequest.find(query)
            .populate('requesterId', 'name')
            .sort({ createdAt: -1 });

        res.json(requests);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
};

// @desc    Pledge to donate (or fulfill)
// @route   PUT /api/blood-requests/:id/donate
// @access  Private
export const pledgeDonation = async (req, res) => {
    try {
        const request = await BloodRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Check if already pledged
        const alreadyPledged = request.donors.find(d => d.userId.toString() === req.user._id.toString());
        if(alreadyPledged) return res.status(400).json({ message: 'You already pledged' });

        request.donors.push({ userId: req.user._id });
        await request.save();

        res.json(request);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
};
