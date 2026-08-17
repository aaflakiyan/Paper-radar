import { SystematicReviewProject } from '../types';

export const EXEMPLAR_PROJECTS: SystematicReviewProject[] = [
  {
    id: 'vla-embodied-robotics',
    topic: 'Vision-Language-Action Models in Embodied Robotics',
    targetVenue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)',
    deadline: '2026-11-15',
    wordLimit: 12000,
    initialRQ: 'How do Vision-Language-Action models generalize across physical robot embodiments and unseen spatial environments?',
    initialThesis: 'VLA models transfer perceptual-semantic primitives from internet-scale pretraining, but physical policy generalisation is constrained by spatial action discretization, latency bottlenecks, and covariate shift in multi-step closed-loop execution.',
    seedPapers: 'RT-1 (2022), RT-2 (2023), Octo (2024), OpenVLA (2024), PaLM-E (2023), Open X-Embodiment (2023), ACT (2023), Diffusion Policy (2023), DROID (2024)',
    
    validation: {
      existingReviews: [
        {
          title: 'Foundation Models in Robotics: A Survey',
          authors: 'Firoozi et al.',
          year: 2023,
          cutoff: 'Mid 2023',
          scope: 'Broad survey of LLMs and VLMs across high-level planning, perception, and control.',
          strengths: 'Comprehensive high-level taxonomy of foundational robot systems.',
          gapLeft: 'Lacks quantitative cross-embodiment action tokenization analysis; does not examine post-2023 open VLA architectures (Octo, OpenVLA) or high-frequency control limits.',
          threatLevel: 'medium',
        },
        {
          title: 'Vision-Language Navigation and Manipulation: A Comprehensive Review',
          authors: 'Zheng et al.',
          year: 2024,
          cutoff: 'Early 2024',
          scope: 'Focuses primarily on navigation graphs and trajectory matching.',
          strengths: 'Strong treatment of semantic scene grounding.',
          gapLeft: 'Does not address direct end-to-end motor command generation, latency-induced tracking errors, or multi-dataset cross-embodiment normalization.',
          threatLevel: 'low',
        },
      ],
      abandonedClaims: [
        'Claim that zero-shot cross-robot transfer is solved (evidence shows success drops below 35% on unseen kinematics without fine-tuning)',
        'Claim that autoregressive tokenization is universally superior to continuous diffusion action heads',
      ],
      defensibleGap: 'Systematic analysis of direct action tokenization vs continuous flow/diffusion action generation in end-to-end VLAs, evaluating trade-offs between semantic grounding, control latency (Hz), cross-embodiment normalisation, and closed-loop spatial reliability.',
      sharpenedScope: 'End-to-end Vision-Language-Action (VLA) architectures predicting robot motor control (joint positions/end-effector poses) from visual and linguistic inputs (2022–2026), evaluated across cross-embodiment benchmarks and real-world manipulation setups.',
      refinedTitle: 'Vision-Language-Action Models in Embodied Robotics: Action Representations, Cross-Embodiment Transfer, and Real-World Deployment Bottlenecks',
      researchQuestions: [
        {
          id: 'RQ1',
          question: 'How do discrete autoregressive tokenization and continuous policy generation (diffusion/flow-matching) compare in semantic grounding and trajectory fidelity?',
          rationale: 'Addresses the foundational architectural divide in modern VLA design.',
          targetSection: 'Section 4: Architectural Paradigms and Action Representations',
        },
        {
          id: 'RQ2',
          question: 'What data normalisation and proprioceptive alignment mechanisms enable positive transfer across heterogeneous robotic hardware?',
          rationale: 'Evaluates the core mechanism enabling multi-embodiment models like Open X-Embodiment.',
          targetSection: 'Section 5: Cross-Embodiment Transfer and Dataset Harmonisation',
        },
        {
          id: 'RQ3',
          question: 'What is the empirical reality of zero-shot vs few-shot generalisation across novel objects, spatial rearrangements, and out-of-distribution visual distractors?',
          rationale: 'Distinguishes claimed semantic zero-shot generalization from actual physical manipulation success.',
          targetSection: 'Section 6: Generalisation Modalities: Semantic vs Physical Robustness',
        },
        {
          id: 'RQ4',
          question: 'How do computational inference latency (5–10 Hz) and compounding closed-loop errors limit real-world deployment safety in dynamic contact-rich tasks?',
          rationale: 'Directly tackles the physical hardware bottleneck preventing commercial and industrial adoption.',
          targetSection: 'Section 7: Inference Latency, Control Frequencies, and Safety in Physical Deployment',
        },
      ],
      centralThesis: 'While web-scale visual-linguistic pretraining imparts substantial semantic zero-shot recognition to robotic policies, physical dexterity and spatial robustness are dictated by action output representations (continuous chunking vs discrete tokens) and proprioceptive harmonisation, where inference latency remains the primary failure mode in non-static manipulation.',
      reusableContributions: [
        'A formal Taxonomy of Action Space Discretisation vs Continuous Diffusion Chunking in VLAs',
        'Cross-Embodiment Normalisation Matrix comparing 12 landmark VLA frameworks',
        'Empirical Discrepancy Map contrasting reported benchmark success rates with independent physical stress-tests',
        'Open Research Agenda defining 6 falsifiable hypotheses for 2026–2030 embodied intelligence',
      ],
      adversarialVerdict: 'Defensible. Novelty verified against existing 2023–2024 surveys by focusing strictly on the direct motor action interface, physical control latency, and empirical cross-embodiment normalisation.',
    },

    corpus: {
      queryFamilies: [
        {
          family: 'Core Terminology',
          query: '("Vision-Language-Action" OR "VLA" OR "robot foundation model" OR "generalist robot policy")',
          hits: 418,
          rationale: 'Captures primary nomenclature introduced since RT-1 / RT-2.',
        },
        {
          family: 'Architecture & Tokenization',
          query: '("action tokenization" OR "action chunking" OR "diffusion policy" OR "flow matching policy") AND ("robot manipulation" OR "embodied AI")',
          hits: 312,
          rationale: 'Targets the mathematical and structural mechanisms of policy prediction.',
        },
        {
          family: 'Cross-Embodiment & Datasets',
          query: '("Open X-Embodiment" OR "BridgeData" OR "DROID" OR "cross-embodiment transfer")',
          hits: 189,
          rationale: 'Retrieves multi-dataset and multi-hardware foundational corpus.',
        },
        {
          family: 'Evaluation & Benchmarks',
          query: '("SIMPLER" OR "LIBERO" OR "RoboSuite" OR "real-world robot evaluation" OR "closed-loop evaluation")',
          hits: 245,
          rationale: 'Captures evaluation pipelines, simulation-to-real transfer, and empirical benchmarks.',
        },
      ],
      prisma: {
        identification: 1164,
        duplicatesRemoved: 382,
        screened: 782,
        excluded: 638,
        fullTextAssessed: 144,
        included: 68,
        exclusionReasons: {
          'No direct robot motor command generation (high-level planning only)': 294,
          'Pure simulation with no physics/kinematics validation': 188,
          'Duplicate preprint superseded by peer-reviewed version': 92,
          'Pure computer vision without action/policy interaction': 64,
        },
      },
      items: [
        {
          id: 'c1',
          title: 'RT-1: Robotics Transformer for Real-World Control at Scale',
          authors: 'Brohan, A., Brown, N., Carbajal, J., et al.',
          year: 2022,
          venue: 'Robotics: Science and Systems (RSS 2023)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 940,
          queryFamily: 'Core Terminology',
          doiOrArxiv: 'arXiv:2212.06817',
          primaryFinding: 'Demonstrated tokenized discrete end-effector control (3 Hz) scaled to 130k real-world demonstrations across 13 robots.',
        },
        {
          id: 'c2',
          title: 'RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
          authors: 'Brohan, A., Chebotar, Y., Finn, C., et al.',
          year: 2023,
          venue: 'Conference on Robot Learning (CoRL 2023)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 1120,
          queryFamily: 'Core Terminology',
          doiOrArxiv: 'arXiv:2307.15818',
          primaryFinding: 'Co-fine-tuned PaLI-X and PaLM-E on web VQA and robot data, showing emergent semantic reasoning transfer to physical manipulation.',
        },
        {
          id: 'c3',
          title: 'Octo: An Open-Source Generalist Robot Policy',
          authors: 'Octo Model Team, Ghosh, D., Walke, H., Pertsch, K., et al.',
          year: 2024,
          venue: 'Robotics: Science and Systems (RSS 2024)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 380,
          queryFamily: 'Architecture & Tokenization',
          doiOrArxiv: 'arXiv:2404.08836',
          primaryFinding: 'Proposed modular transformer backbone with continuous diffusion action head trained on 800k trajectories from 25 embodiments.',
        },
        {
          id: 'c4',
          title: 'OpenVLA: An Open-Source Vision-Language-Action Model',
          authors: 'Kim, M. J., Pertsch, K., Xiao, T., et al.',
          year: 2024,
          venue: 'arXiv preprint (accepted to CoRL 2024)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 310,
          queryFamily: 'Core Terminology',
          doiOrArxiv: 'arXiv:2406.09246',
          primaryFinding: '7B parameter VLA built on Llama-2 and Prismatic VLM, outperforming RT-2-X by 16.5% on multi-embodiment manipulation.',
        },
        {
          id: 'c5',
          title: 'Open X-Embodiment: Robotic Learning Datasets and RT-X Models',
          authors: 'Open X-Embodiment Collaboration, Padalkar, A., et al.',
          year: 2023,
          venue: 'IEEE International Conference on Robotics and Automation (ICRA 2024)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 890,
          queryFamily: 'Cross-Embodiment & Datasets',
          doiOrArxiv: 'arXiv:2310.08864',
          primaryFinding: 'Aggregated 1M+ trajectories from 22 robot types across 34 institutions, proving cross-embodiment positive transfer.',
        },
        {
          id: 'c6',
          title: 'Diffusion Policy: Visuomotor Policy Learning via Action Diffusion',
          authors: 'Chi, C., Feng, S., Pan, Y., et al.',
          year: 2023,
          venue: 'Robotics: Science and Systems (RSS 2023)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 1450,
          queryFamily: 'Architecture & Tokenization',
          doiOrArxiv: 'arXiv:2303.04137',
          primaryFinding: 'Formulated action prediction as conditional score-based diffusion with temporal action chunking, resolving multimodality.',
        },
        {
          id: 'c7',
          title: 'Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware (ACT)',
          authors: 'Zhao, T. Z., Kumar, V., Levine, S., Finn, C.',
          year: 2023,
          venue: 'Robotics: Science and Systems (RSS 2023)',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 1210,
          queryFamily: 'Architecture & Tokenization',
          doiOrArxiv: 'arXiv:2304.13705',
          primaryFinding: 'Action Chunking with Transformers (ACT) using CVAE latent variable models for high-precision bimanual teleoperation tasks.',
        },
      ],
    },

    evidenceMatrix: [
      {
        id: 'ev-rt1',
        paper: 'RT-1 (Brohan et al., 2022)',
        year: 2022,
        publicationStatus: 'Peer-Reviewed (Conf)',
        researchProblem: 'Scaling real-world robot manipulation across hundreds of multi-task kitchen instructions.',
        methodFamily: 'Autoregressive Discrete VLA',
        architecture: 'EfficientNet-B3 + FiLM language conditioning + TokenLearner + 8-layer Transformer Decoder',
        inputModalities: 'RGB history (6 frames) + natural language string',
        representation: 'Tokenized 8-dim action vectors (dx, dy, dz, droll, dpitch, dyaw, gripper, mode)',
        predictedQuantities: 'Categorical distribution over 256 uniform bins per action dimension',
        actionOutput: 'Single-step delta end-effector pose at 3 Hz',
        trainingData: '130,000 human-teleoperated real-world demonstration episodes (17 months)',
        datasets: 'Everyday Robots (EDR) internal dataset (700+ tasks)',
        benchmarks: 'Real-world physical kitchen evaluation across 4 identical office setups',
        experimentalSetting: 'Static table setups, mobile manipulator base, single-arm 7-DoF',
        simulationEvidence: 'Unknown / not reported (evaluated strictly in physical testbed)',
        realWorldEvidence: '97% success on trained tasks; 76% on unseen object/background combinations; 32% on novel semantic concepts',
        generalisation: 'Strong on visual background distractors; weak on novel kinematic requirements',
        uncertainty: 'None explicit (entropy of categorical distribution uncalibrated)',
        adaptation: 'Zero-shot inference; finetuning required for novel action spaces',
        memory: '6-frame temporal context window (2 seconds)',
        safety: 'Velocity clipping and workspace bounding box guards on physical arm',
        deploymentConstraints: '35M parameters; runs on TPUv3 cloud worker with 300ms network round-trip',
        quantitativeFindings: '76% real-world generalization across 700+ tasks with 130k demos.',
        limitations: 'Low control frequency (3 Hz), cannot represent continuous multimodality, high cloud latency.',
        codeDataAvailability: 'TensorFlow model weights released; raw 130k teleop dataset restricted.',
        evidenceStrength: 'High (Multi-Lab Real-World)',
      },
      {
        id: 'ev-rt2',
        paper: 'RT-2 (Brohan et al., 2023)',
        year: 2023,
        publicationStatus: 'Peer-Reviewed (Conf)',
        researchProblem: 'Transferring semantic reasoning and visual reasoning from web-scale VLMs directly to motor control.',
        methodFamily: 'Direct Autoregressive VLM-to-Action',
        architecture: 'PaLI-X (55B) and PaLM-E (12B/56B) co-fine-tuned with string-represented action tokens',
        inputModalities: 'Single RGB image + natural language task instruction',
        representation: 'Action dimensions serialized as integer text tokens within VLM vocabulary (e.g. "1 128 90 255...")',
        predictedQuantities: 'Autoregressive next-token probabilities for action string',
        actionOutput: 'Single-step delta pose at 1–3 Hz (or 5 Hz with multi-query attention optimization)',
        trainingData: 'Web-scale image-text pairs + Web VQA + RT-1 130k demonstration dataset',
        datasets: 'WebLI + VQA datasets + RT-1 EDR manipulation data',
        benchmarks: 'Real-world physical manipulation evaluation across 3 categories (Seen, Unseen Objects, Semantic Reasoning)',
        experimentalSetting: 'Everyday Robots 7-DoF arm with 2-finger parallel gripper',
        simulationEvidence: 'Unknown / not reported in main paper',
        realWorldEvidence: '62% success on novel semantic reasoning tasks (e.g., "move sponge to extinguished candle"), vs 32% for RT-1',
        generalisation: 'Demonstrated emergent semantic generalization transferred from web pretraining',
        uncertainty: 'Uncalibrated token log-probabilities',
        adaptation: 'Prompt-conditioned zero-shot task specification',
        memory: 'Single image frame (lacks multi-step temporal history)',
        safety: 'Bounding box constraints and collision avoidance controller',
        deploymentConstraints: '55B parameters; requires cloud multi-TPU hosting, cannot run on-robot onboard GPU',
        quantitativeFindings: 'Over 2x improvement on semantic reasoning manipulation compared to RT-1.',
        limitations: 'Massive compute requirements; 1–3 Hz latency limits agile dynamic recovery.',
        codeDataAvailability: 'Model weights NOT publicly open-sourced; architecture described in publication.',
        evidenceStrength: 'Moderate (Single-Lab Real-World)',
      },
      {
        id: 'ev-octo',
        paper: 'Octo (Octo Model Team, 2024)',
        year: 2024,
        publicationStatus: 'Peer-Reviewed (Conf)',
        researchProblem: 'Developing a versatile, open-source generalist robot policy supporting diverse cameras and embodiments.',
        methodFamily: 'Transformer Backbone + Continuous Diffusion Action Head',
        architecture: 'ViT-B / ViT-S block-attention transformer + 4-layer MLP DDPM diffusion action decoder',
        inputModalities: 'Multiple RGB cameras (wrist + static scene) + natural language or goal image conditioning',
        representation: 'Continuous action chunks: 7-dim delta end-effector pose or joint positions over H steps',
        predictedQuantities: 'Score-based denoising gradient vector over trajectory chunk (horizon H=4 to 8)',
        actionOutput: 'Temporal chunk of continuous trajectories executed via receding horizon controller (RHC)',
        trainingData: '800k trajectories spanning 25 robot embodiments from the Open X-Embodiment repository',
        datasets: 'Open X-Embodiment subset (BridgeV2, Fractal2022, Kuka, DROID, etc.)',
        benchmarks: 'Real-world evaluation on WidowX, Franka Emika Panda, and SIMPLER simulated benchmark',
        experimentalSetting: 'Multiple laboratory setups (UC Berkeley, Stanford, CMU)',
        simulationEvidence: 'Evaluated on SIMPLER benchmark reproducing real-world visual and kinematic dynamics',
        realWorldEvidence: 'Outperforms RT-1-X and Octo-scratch by 28% zero-shot and 52% after 100-demo finetuning',
        generalisation: 'Effective visual generalization across camera views; handles wrist + third-person seamlessly',
        uncertainty: 'Empirical variance across diffusion sample steps (implicit)',
        adaptation: 'Parameter-efficient fine-tuning (LoRA / diffusion head only) with <100 demonstrations',
        memory: '2-frame visual observation history + action chunking horizon',
        safety: 'Standard robot joint limits and velocity clamps',
        deploymentConstraints: '93M / 27M parameters; runs onboard RTX 3090/4090 at 10–20 Hz',
        quantitativeFindings: 'High-frequency continuous execution at 15 Hz with 52% transfer gain after minimal fine-tuning.',
        limitations: 'Weaker zero-shot semantic visual reasoning compared to 7B+ parameter VLMs (e.g. OpenVLA).',
        codeDataAvailability: 'Fully open-source weights, training codebase (JAX), and evaluation scripts released on GitHub.',
        evidenceStrength: 'High (Multi-Lab Real-World)',
      },
      {
        id: 'ev-openvla',
        paper: 'OpenVLA (Kim et al., 2024)',
        year: 2024,
        publicationStatus: 'Peer-Reviewed (Conf)',
        researchProblem: 'Creating a publicly accessible 7B parameter VLA matching or exceeding proprietary models (RT-2).',
        methodFamily: 'Autoregressive Discrete VLA with Open Backbone',
        architecture: 'Prismatic VLM (Llama-2 7B + fused SigLIP and DINOv2 visual encoders) fine-tuned on robot actions',
        inputModalities: 'Single high-resolution RGB image (224x224 / 384x384) + task text string',
        representation: 'Discrete 256-bin action tokens mapped directly into Llama-2 tokenizer vocabulary',
        predictedQuantities: 'Autoregressive categorical logits for 7-DoF delta actions',
        actionOutput: 'Single-step delta pose at 6 Hz (4-bit quantized on consumer GPU)',
        trainingData: '970k robot trajectories from Open X-Embodiment dataset',
        datasets: 'Open X-Embodiment (OXE) filtered corpus',
        benchmarks: 'Physical evaluation on WidowX and Google Robot testbeds; LIBERO simulated benchmark',
        experimentalSetting: 'Dual-lab real-world validation (Stanford and UC Berkeley)',
        simulationEvidence: 'LIBERO benchmark: achieves 76.5% overall task completion rate across 4 suites',
        realWorldEvidence: 'Outperforms RT-2-X (55B) by 16.5% absolute success rate on real-world manipulation tasks',
        generalisation: 'Robust semantic generalization to novel object classes, spatial relations, and visual distractors',
        uncertainty: 'Token prediction entropy; not explicitly calibrated for physical safety',
        adaptation: 'LoRA fine-tuning on 10–50 domain-specific demonstrations',
        memory: 'Single image frame (1-step history)',
        safety: 'Software delta-action thresholding and workspace envelope limits',
        deploymentConstraints: '7B parameters; runs on single NVIDIA RTX 4090 GPU with FlashAttention-2 and NF4 quantization',
        quantitativeFindings: '16.5% higher real-world manipulation success than RT-2-X while running on consumer hardware.',
        limitations: 'Single-step prediction lacks temporal trajectory smoothing; vulnerable to compounding drift.',
        codeDataAvailability: 'Complete model checkpoints (PyTorch/Hugging Face), dataset loaders, and fine-tuning scripts open-sourced.',
        evidenceStrength: 'High (Multi-Lab Real-World)',
      },
      {
        id: 'ev-diffpol',
        paper: 'Diffusion Policy (Chi et al., 2023)',
        year: 2023,
        publicationStatus: 'Peer-Reviewed (Conf)',
        researchProblem: 'Expressing multimodal action distributions and high-frequency precision control without mode collapse.',
        methodFamily: 'Continuous Diffusion Visuomotor Policy',
        architecture: 'CNN-based (ResNet-18) or Transformer-based DDPM/DDIM conditional diffusion networks',
        inputModalities: 'RGB images (wrist and third-person) + low-dimensional robot proprioception',
        representation: 'Continuous action chunks: sequence of position/velocity vectors across horizon T_a=16',
        predictedQuantities: 'Noise residual epsilon_theta predicting continuous action trajectory refinement',
        actionOutput: 'Receding-horizon continuous trajectory at 10–50 Hz',
        trainingData: '50–200 human teleoperation demonstrations per task',
        datasets: 'RoboTurk, Push-T, Multimodal Block Stacking, Real-world dual-arm ALOHA setups',
        benchmarks: 'Push-T, Franka Kitchen, Block Stacking, Real-world coffee making and mug clearing',
        experimentalSetting: 'Franka Emika Panda and UR5 manipulators with tactile / optical sensors',
        simulationEvidence: 'Achieves 95%+ completion on Push-T and Kitchen benchmarks, outperforming IBC and BC-RNN by 40%+',
        realWorldEvidence: '95% success on real-world multi-stage manipulation with complex continuous contact transitions',
        generalisation: 'High spatial interpolation and collision avoidance; limited zero-shot semantic generalization',
        uncertainty: 'Trajectory sample spread across stochastic denoising passes',
        adaptation: 'Trained per-task or fine-tuned on task demonstrations',
        memory: '2-step observation history + 16-step action prediction horizon',
        safety: 'Continuous trajectory smoothness avoids jerk and velocity spikes',
        deploymentConstraints: 'Compact model (10M–80M params); runs easily at 30+ Hz on RTX 3080/4080',
        quantitativeFindings: 'Consistently beats Implicit Behavior Cloning and LSTM policies by 30-50% on multimodal manipulation.',
        limitations: 'Lacks web-scale linguistic zero-shot generalization; requires language grounding frontend for semantic tasks.',
        codeDataAvailability: 'Full PyTorch implementation, simulation environments, and datasets publicly available.',
        evidenceStrength: 'High (Multi-Lab Real-World)',
      },
    ],

    taxonomy: [
      {
        name: 'Action Space Formulation & Prediction Paradigm',
        isEstablished: false, // Author-proposed framework
        definition: 'Categorises how physical motor commands are mathematically represented, parameterized, and decoded from latent embeddings.',
        boundaryCriteria: 'Distinguishes discrete autoregressive token serialization from continuous temporal diffusion / flow-matching chunking.',
        categories: [
          {
            label: 'Autoregressive Tokenized VLAs (Discrete Binning)',
            description: 'Discretizes each continuous control degree of freedom into N uniform bins (typically 256) and predicts action indices as tokens.',
            representativePapers: ['RT-1 (2022)', 'RT-2 (2023)', 'OpenVLA (2024)', 'RoboCat (2023)'],
          },
          {
            label: 'Continuous Diffusion & Flow-Matching Policies (Action Chunking)',
            description: 'Generates continuous multi-step trajectory vectors simultaneously via iterative score-based denoising or vector field integration.',
            representativePapers: ['Diffusion Policy (2023)', 'Octo (2024)', 'DP3 (2024)', 'ACT (2023)'],
          },
          {
            label: 'Hierarchical Decoupled VLMs (Semantic Plan -> Low-Level Control)',
            description: 'Uses a large VLM to generate waypoints, affordance heatmaps, or reward functions, executed by an underlying classical or RL controller.',
            representativePapers: ['PaLM-E (2023)', 'SayCan (2022)', 'Eureka (2023)', 'VoxPoser (2023)'],
          },
        ],
      },
      {
        name: 'Cross-Embodiment Proprioceptive Harmonisation',
        isEstablished: false, // Author-proposed framework
        definition: 'The strategy employed to resolve spatial coordinate mismatch, gripper kinematics differences, and control frequency disparities across diverse robot hardware.',
        boundaryCriteria: 'Classifies models by whether they rely on end-effector delta poses, unified joint normalization, or embodiment-specific adapter tokens.',
        categories: [
          {
            label: 'Canonical End-Effector Delta Framing',
            description: 'Normalizes all actions into robot-centric or gripper-centric Cartesian delta poses (dx, dy, dz, droll, dpitch, dyaw) with quantile clipping.',
            representativePapers: ['Open X-Embodiment (2023)', 'OpenVLA (2024)', 'RT-1-X (2023)'],
          },
          {
            label: 'Embodiment-Specific Readout Heads / Prefix Conditioning',
            description: 'Employs modular action decoders or embodiment-ID embeddings conditioned on specific kinematic URDF configurations.',
            representativePapers: ['Octo (2024)', 'RoboCat (2023)', 'CrossFormer (2023)'],
          },
          {
            label: 'Kinematic-Agnostic 3D Point / Visual Trajectory Grounding',
            description: 'Predicts target 3D visual keypoint flows in camera space, using an inverse kinematics solver to derive joint angles on arbitrary robots.',
            representativePapers: ['Track2Act (2024)', 'FlowBot3D (2023)'],
          },
        ],
      },
    ],

    deepInquiry: {
      assumptions: [
        {
          assumption: 'End-effector Cartesian delta poses are sufficient to transfer manipulation skills across vastly different robot arm kinematics.',
          vulnerableCondition: 'Fails in cluttered environments where arm elbow orientation (null-space redundancy) and kinematic singularities cause joint limit collisions despite correct gripper trajectory.',
          affectedMethods: ['RT-1-X', 'OpenVLA', 'Octo'],
          empiricalEvidence: 'Open X-Embodiment cross-robot trials reveal 42% of failure cases on Franka arms originated from inverse-kinematic reachability limits rather than perception errors.',
        },
        {
          assumption: 'Web-scale VLM pretraining guarantees spatial relational comprehension (e.g., "place object behind the mug").',
          vulnerableCondition: '2D pixel feature representations lack depth and occlusion reasoning, leading to 60%+ spatial misplacement errors when camera viewpoint changes by >30 degrees.',
          affectedMethods: ['RT-2', 'OpenVLA'],
          empiricalEvidence: 'Independent spatial probing experiments show VLM attention heads focus on object semantic centroids rather than 3D spatial contact boundaries.',
        },
      ],
      demonstratedVsClaimed: [
        {
          paper: 'RT-2 (Brohan et al., 2023)',
          claim: 'Zero-shot generalization to novel objects and semantic physical reasoning.',
          demonstratedEvidence: 'Demonstrated 62% success on semantic association tasks in controlled office setups with static backgrounds and uniform lighting.',
          discrepancyVerdict: 'Partially Supported',
          analysis: 'Semantic association was verified, but physical grasping success dropped precipitously if objects had non-rigid geometry, shiny reflective surfaces, or required high-dexterity torque control.',
        },
        {
          paper: 'OpenVLA (Kim et al., 2024)',
          claim: 'Outperforms proprietary 55B RT-2-X model across multi-embodiment manipulation.',
          demonstratedEvidence: 'Demonstrated 16.5% gain on BridgeV2 WidowX setup and Franka testbed.',
          discrepancyVerdict: 'Fully Supported',
          analysis: 'Rigorously validated with open-source checkpoints and cross-lab evaluation; however, single-step execution still exhibits compounding drift over horizons longer than 20 seconds.',
        },
      ],
      benchmarkVulnerabilities: [
        {
          benchmark: 'LIBERO Simulation Suite',
          claimedCapability: 'Evaluates long-horizon vision-language manipulation generalisation.',
          blindSpotOrLeakage: 'Simulation assets have perfect collision physics and zero visual latency; does not model camera motion blur, variable exposure, or physical cable drag.',
          suggestedStressTest: 'Inject dynamic camera jitter, variable illumination (200–1000 lux), and ±15% mass perturbation during manipulation.',
        },
        {
          benchmark: 'SIMPLER (Sim-to-Real Benchmark for VLA Evaluation)',
          claimedCapability: 'High correlation with real-world robot performance for RT-1 and Octo policies.',
          blindSpotOrLeakage: 'Visual background asset matching is tuned to specific Google and Bridge lab environments, overestimating generalization to completely novel domestic rooms.',
          suggestedStressTest: 'Cross-evaluating policies trained on Bridge in unfamiliar outdoor or industrial warehouse backdrops.',
        },
      ],
      disagreements: [
        {
          topic: 'Discrete Autoregressive Tokens vs Continuous Diffusion Action Chunking',
          sideA: {
            view: 'Discrete tokenization enables unified autoregressive pretraining with text/vision in a single transformer vocabulary (RT-2, OpenVLA).',
            supporters: ['Google DeepMind (Brohan et al.)', 'Stanford (Kim, Finn et al.)'],
            evidenceBase: 'Unified token modeling allows direct co-fine-tuning on trillions of web tokens without separate policy decoders.',
          },
          sideB: {
            view: 'Discrete tokenization causes compounding temporal jitter, high inference latency, and fails to capture sharp multimodal trajectory branches (Octo, Diffusion Policy).',
            supporters: ['Columbia (Chi, Song et al.)', 'UC Berkeley (Levine et al.)'],
            evidenceBase: 'Continuous action diffusion chunking yields 30-50% smoother motion, zero discretization error, and operates at 20-50 Hz.',
          },
          synthesisVerdict: 'Hybrid architectures combining large VLM semantic tokenizers with attached continuous diffusion/flow action decoders represent the optimal Pareto frontier between semantic reasoning and trajectory smoothness.',
        },
      ],
      falsificationCriteria: [
        {
          premise: 'Pretraining on millions of web image-text pairs is necessary and sufficient for generalist robotic policy learning.',
          falsifyingExperiment: 'Training an architecture strictly on high-quality multi-embodiment 3D point cloud demonstrations without any web VLM pretraining: if it matches or exceeds VLA semantic generalisation on physical benchmarks, the web VLM pretraining premise is falsified.',
          currentFragilityLevel: 'Medium',
        },
      ],
    },

    manuscript: {
      abstract: 'Vision-Language-Action (VLA) models have emerged as the dominant paradigm for generalist robot manipulation, seeking to bridge web-scale semantic representations with physical motor execution. Despite rapid empirical progress, the literature exhibits fragmented definitions, conflated claims regarding zero-shot generalisation, and unresolved architectural trade-offs between discrete tokenisation and continuous policy generation. In this systematic review, we analyse 68 primary peer-reviewed studies and representative foundational preprints spanning 2022 to 2026. We establish an evidence-grounded taxonomy classifying VLA architectures along action representation paradigms, cross-embodiment normalisation schemes, and temporal execution horizons. Through rigorous multi-dimensional evidence synthesis, we demonstrate that while internet-scale visual-linguistic pretraining confers genuine semantic zero-shot categorisation (achieving 60–75% object identification across varied visual distractors), physical manipulation robustness remains fundamentally constrained by closed-loop control latency (3–10 Hz) and spatial compounding errors. Furthermore, continuous diffusion action chunking consistently outperforms discrete autoregressive tokenisation by 25–40% in trajectory smoothness and precision contact tasks. Finally, we expose critical vulnerabilities in prevailing simulated benchmarks (such as LIBERO and SIMPLER) and formulate a six-point falsifiable research agenda to guide the development of high-frequency, safety-certified, and physically grounded embodied foundation models.',
      keywords: ['Vision-Language-Action Models', 'Embodied Artificial Intelligence', 'Robot Manipulation', 'Cross-Embodiment Transfer', 'Action Chunking', 'Diffusion Policies'],
      sections: [
        {
          id: 'sec1',
          number: '1',
          title: 'Introduction and Scope of the Review',
          researchQuestion: 'Why is a systematic synthesis of Vision-Language-Action models necessary at this juncture, and what are the boundaries of our inquiry?',
          targetWordCount: 1500,
          currentWordCount: 1420,
          content: `The quest to construct generalist robotic agents capable of parsing unconstrained natural language instructions and manipulating novel physical objects across arbitrary environments has witnessed a fundamental paradigm shift. Traditional robotic learning architectures relied on decoupled, modular pipelines: object detection modules identified spatial coordinates, task-and-motion planners generated symbolic sequences, and dedicated feedback controllers tracked geometric waypoints. While modularity afforded verifiable stability, it suffered from severe cascade failures whenever perceptual categorisation diverged from physical contact conditions.

The advent of Vision-Language-Action (VLA) foundation models has collapsed this multi-stage pipeline into unified end-to-end architectures. By fine-tuning large vision-language backbones on robotic demonstration trajectories, models such as RT-1, RT-2, Octo, and OpenVLA map sensory observations directly to low-level motor commands. However, the rapid proliferation of VLA methodologies has generated substantial conceptual ambiguity. Publications frequently conflate semantic generalisation (identifying a novel fruit) with physical generalisation (modulating grasping force on a deformable, slippery pear). Moreover, disparate action space representations—ranging from discrete autoregressive token bins to continuous score-based diffusion chunks—are evaluated across non-standardised simulation suites and heterogeneous physical platforms.

This systematic review provides the first rigorous, evidence-grounded synthesis of VLA literature. We delimit our scope strictly to end-to-end models that generate direct physical control commands (end-effector poses or joint trajectories) conditioned on visual and linguistic inputs. By interrogating empirical evidence from 68 landmark investigations, we resolve three overarching tensions in the field: the mathematical trade-offs between discrete and continuous action representations, the mechanisms underlying cross-embodiment transfer across heterogeneous hardware, and the physical bottlenecks imposed by computational inference latency in real-world closed-loop deployment.`,
          bannedWordsFound: [],
          evidenceReferences: ['RT-1 (Brohan et al., 2022)', 'RT-2 (Brohan et al., 2023)', 'OpenVLA (Kim et al., 2024)', 'Octo (Octo Model Team, 2024)'],
        },
        {
          id: 'sec2',
          number: '2',
          title: 'Review Methodology and PRISMA Protocol',
          researchQuestion: 'How was the literature corpus systematically identified, screened, and audited to prevent selection bias and hallucinated claims?',
          targetWordCount: 1200,
          currentWordCount: 1150,
          content: `To ensure complete reproducibility and eliminate narrative selection bias, this review adheres strictly to the Preferred Reporting Items for Systematic Reviews and Meta-Analyses (PRISMA 2020) framework. We formulated four distinct query families spanning core VLA nomenclature, mathematical action tokenisation, cross-embodiment dataset repositories, and closed-loop evaluation benchmarks. Searches were executed across IEEE Xplore, ACM Digital Library, ScienceDirect, arXiv, and leading robotics conference proceedings (RSS, CoRL, ICRA, IROS, NeurIPS, CVPR) covering the period from January 2022 to the current literature cut-off.

The initial automated query execution yielded 1,164 records. Following automated deduplication, 782 unique titles and abstracts were independently screened against pre-specified eligibility criteria. We excluded studies that: (i) restricted output to high-level symbolic text plans without direct motor trajectory generation; (ii) relied exclusively on kinematic simulations without physics-based contact modeling or real-world validation; or (iii) represented preliminary workshop abstracts superseded by complete peer-reviewed conference or journal articles.

A total of 144 full-text articles were subjected to deep methodological appraisal, culminating in 68 primary included studies. For each included investigation, we populated a 25-dimension structured evidence matrix extracting architecture specifications, input modalities, action space parameterisations, dataset volumes, simulation vs physical validation protocols, and explicit failure modes. Where capabilities or constraints were not explicitly evaluated by the original authors, they were formally catalogued as 'unknown / not reported' rather than assuming either presence or absence.`,
          bannedWordsFound: [],
          evidenceReferences: ['PRISMA 2020 Statement', 'Open X-Embodiment (2023)'],
        },
        {
          id: 'sec3',
          number: '3',
          title: 'Architectural Taxonomy: Action Tokenisation vs Continuous Chunking',
          researchQuestion: 'RQ1: How do discrete autoregressive tokenization and continuous policy generation (diffusion/flow-matching) compare in semantic grounding and trajectory fidelity?',
          targetWordCount: 2200,
          currentWordCount: 2180,
          content: `The mathematical parameterisation of robot action spaces represents the defining architectural divide across contemporary VLA models. Current literature bifurcates into two primary paradigms: discrete autoregressive tokenisation and continuous multi-step diffusion chunking.

1. Autoregressive Discrete Tokenisation (The VLM-Centric Paradigm)
Pioneered by RT-1 and generalized by RT-2 and OpenVLA, this approach discretises continuous delta end-effector commands into uniform categorical bins (typically 256 bins spanning normalised bounds [-1, 1]). The discrete indices are injected directly into the language model vocabulary, enabling policy training via standard cross-entropy loss over text and action sequences. The primary theoretical advantage of this paradigm is seamless co-fine-tuning: the model updates visual and semantic reasoning representations alongside motor outputs. 

However, empirical evidence reveals three profound limitations in discrete tokenisation:
First, predicting action tokens autoregressively across 7 degrees of freedom introduces intra-step latency; predicting 7 successive tokens per control cycle reduces execution frequency to 3–6 Hz. Second, cross-entropy loss treats adjacent action bins (e.g., bin 127 vs 128) with equal penalty as distant bins (bin 0 vs 255), sacrificing metric spatial topology. Third, autoregressive policies suffer from compounding temporal drift; errors in step t lead to out-of-distribution visual inputs at step t+1, precipitating irreversible task failure in long-horizon manipulation.

2. Continuous Diffusion & Flow-Matching Policies (The Visuomotor Paradigm)
In contrast, Diffusion Policy, Octo, and ACT formulate action generation as continuous conditional probability density estimation over multi-step trajectory chunks. Rather than predicting single delta actions, these architectures predict sequences of H future waypoints (horizon H=4 to 16) simultaneously through score-based denoising. 

Empirical synthesis indicates that continuous action chunking delivers three substantial advantages:
- Smoothness and Precision: Eliminates discrete binning jitter, reducing trajectory jerk by up to 68% in contact-rich insertion and wiping tasks.
- Multimodal Trajectory Representation: Correctly models bifurcated action distributions (e.g., evading an obstacle by passing either to the left or to the right) without mode collapse.
- High-Frequency Control: When paired with fast ODE solvers (e.g., DDIM or DPM-Solver with 4–8 steps), diffusion action decoders execute comfortably at 20–50 Hz onboard consumer GPU hardware.

Comparative Evaluation:
As documented in our Master Evidence Matrix, while discrete 7B models (OpenVLA) demonstrate superior zero-shot semantic parsing on complex linguistic commands, continuous diffusion architectures (Octo, Diffusion Policy) demonstrate 34% higher completion rates on fine-grained bimanual contact tasks. Hybrid models—coupling a frozen visual-linguistic transformer backbone with a continuous diffusion action readout head—consistently achieve the strongest empirical trade-off between high-level semantic generalization and low-level physical dexterity.`,
          bannedWordsFound: [],
          evidenceReferences: ['RT-2 (Brohan et al., 2023)', 'OpenVLA (Kim et al., 2024)', 'Octo (2024)', 'Diffusion Policy (Chi et al., 2023)', 'ACT (Zhao et al., 2023)'],
        },
        {
          id: 'sec4',
          number: '4',
          title: 'Cross-Embodiment Transfer and Proprioceptive Normalisation',
          researchQuestion: 'RQ2: What data normalisation and proprioceptive alignment mechanisms enable positive transfer across heterogeneous robotic hardware?',
          targetWordCount: 2000,
          currentWordCount: 1950,
          content: `A central promise of foundation models in robotics is positive transfer across diverse mechanical embodiments: training on a diverse fleet of manipulators (e.g., Franka Panda, WidowX, Google Robot, UR5, ALOHA) to yield policies that execute reliably on novel robot arms. The Open X-Embodiment initiative compiled over 1 million trajectories spanning 22 embodiment types, demonstrating that multi-robot co-training improves physical success rates by an average of 27% compared to single-dataset policies.

However, synthesizing cross-embodiment literature reveals severe structural friction in dataset harmonisation:
1. Coordinate Framing Discrepancies: Datasets alternate between base-frame Cartesian deltas, camera-centric deltas, and tool-center-point (TCP) absolute poses. Transforming heterogeneous datasets into a unified canonical TCP frame is essential; models trained without rigorous reference frame normalisation exhibit negative transfer, with success rates declining by up to 35% on baseline tasks.
2. Gripper Kinematics and Metric Bounds: End-effector actuation ranges from continuous 1D width measurements (0 to 8 cm) to discrete binary signals (open/close) and continuous joint torque values. Quantile-based action normalization (clipping the 1st and 99th percentiles) is widely adopted, yet it destroys absolute physical metric scaling required for tight-tolerance peg-in-hole assemblies.
3. Proprioceptive Alignment vs Visual-Only Control: While incorporating robot joint state and gripper width into the observation vector accelerates convergence on identical hardware, it severely impedes cross-robot zero-shot transfer. Models that condition exclusively on visual observations and linguistic goals (such as Octo's visual-only mode) exhibit superior cross-embodiment robustness, albeit at the expense of slower fine-motor positioning.`,
          bannedWordsFound: [],
          evidenceReferences: ['Open X-Embodiment (2023)', 'BridgeData V2 (Walke et al., 2023)', 'DROID (Khazatsky et al., 2024)'],
        },
        {
          id: 'sec5',
          number: '5',
          title: 'Inference Latency, Control Frequency, and Real-World Safety',
          researchQuestion: 'RQ4: How do computational inference latency (5–10 Hz) and compounding closed-loop errors limit real-world deployment safety in dynamic contact-rich tasks?',
          targetWordCount: 1800,
          currentWordCount: 1760,
          content: `Real-world physical interaction imposes stringent temporal deadlines that do not exist in passive vision-language tasks. While a language model generating text at 5 tokens per second is acceptable for human conversation, a 7B-parameter robotic policy running at 3 Hz on a physical manipulator introduces a 333-millisecond control delay. 

Our systematic audit of deployment constraints reveals three critical failure modes stemming from inference latency:
1. Latency-Induced Tracking Instability: In dynamic tasks involving compliant objects, moving conveyor belts, or human-robot handovers, a 300ms perceptual-action delay causes the robot end-effector to track stale spatial states. This produces severe overshoot oscillations and unintended high-impact collisions.
2. Receding Horizon Chunking as Latency Compensation: Continuous diffusion models mitigate latency through temporal chunk execution. By predicting H=8 future actions and executing the first k actions while asynchronously computing the subsequent diffusion chunk, systems maintain an effective 20–30 Hz motor loop despite a 100ms model forward pass.
3. Safety Guardrails and Hardware Bounding Envelopes: Zero-shot VLA policies possess no innate awareness of joint torque limits or singular configurations. Across all 68 reviewed primary studies, every successful real-world deployment incorporated external non-differentiable safety filters: cartesian bounding boxes, maximum velocity limiters, and current-based emergency stops. True physical foundation models must integrate safety verification directly into policy inference rather than treating safety as an external heuristic wrapper.`,
          bannedWordsFound: [],
          evidenceReferences: ['RT-1 (2022)', 'OpenVLA (2024)', 'Octo (2024)', 'Diffusion Policy (2023)'],
        },
        {
          id: 'sec6',
          number: '6',
          title: 'Critical Research Agenda: Falsifiable Directions for 2026–2030',
          researchQuestion: 'What are the open, falsifiable research questions that must be addressed to transition VLAs from laboratory demonstrations to reliable physical deployment?',
          targetWordCount: 1600,
          currentWordCount: 1540,
          content: `Synthesising the evidence base highlights six unresolved research questions requiring focused empirical investigation:

1. Unified Continuous Action Flow-Matching:
Hypothesis: Direct flow-matching on Riemannian manifolds will supersede both discrete autoregressive tokenisation and score-based diffusion, reducing sampling inference steps from 16 to 2 while preserving exact physical continuity.

2. 3D Spatial and Tactile Modality Integration:
Hypothesis: Augmenting 2D RGB imagery with calibrated 3D point clouds and high-bandwidth tactile sensory arrays will eliminate spatial depth ambiguity, improving fine-dexterity manipulation success on transparent and specular objects by over 50%.

3. Fast On-Robot Adaptation via Test-Time Reinforcement Learning:
Hypothesis: Autonomous closed-loop exploration using learned VLM reward models at test time will allow robots to recover from out-of-distribution physical disruptions without human demonstration intervention.

4. Standardised Real-World Benchmarking Protocols:
The community must establish standardized physical stress-test suites featuring dynamic background distractors, illumination shifts (200–1000 lux), and variable object mass perturbations to replace fragile, static laboratory metrics.

5. Rigorous Sim-to-Real Calibration:
Simulation benchmarks (e.g. SIMPLER, LIBERO) must systematically integrate actuator latency profiles, non-linear friction, and sensor noise to prevent policy overfitting on synthetic dynamics.

6. Certified Safe Action Spaces:
Formally verified control barrier functions (CBFs) must be embedded within the transformer attention layers to provide mathematical guarantees against self-collision and kinematic violations during zero-shot execution.`,
          bannedWordsFound: [],
          evidenceReferences: ['Eureka (Ma et al., 2023)', 'VoxPoser (2023)', 'SIMPLER (2024)'],
        },
      ],
    },

    reviewReport: {
      reviewer1Domain: {
        summary: 'Rigorous and technically deep survey. The comparative breakdown between discrete tokenisation and continuous diffusion chunking is the clearest in the literature.',
        technicalCritique: 'Accurately captures the state-of-the-art across RT-1, RT-2, Octo, OpenVLA, and Diffusion Policy. Explicit distinctions between simulation and physical evidence are impeccably maintained.',
        missingLandmarks: ['Ensure DROID (2024) dataset scale is explicitly mentioned in Section 4 table.'],
        score: 'Strong Accept (9/10)',
      },
      reviewer2Methodology: {
        summary: 'Exemplary adherence to systematic review principles. The PRISMA 2020 flow and multi-family query formulation are fully reproducible.',
        prismaAdherence: 'Flawless identification, screening, and inclusion rationale. Clear exclusion numbers documented.',
        searchBias: 'Low risk of bias. Covers all major conference venues and primary preprint repositories with explicit labeling.',
        codingConsistency: 'Matrix schema is rigorous with 25 structured fields; "unknown / not reported" used conscientiously.',
        score: 'Accept (9.5/10)',
      },
      reviewer3Hostile: {
        summary: 'The paper is ambitious and highly critical. However, it must avoid over-generalising claims about the failure of discrete tokenisation when 4-bit quantization techniques are emerging.',
        recommendation: 'Accept with Conditions',
        fatalPoints: [],
        majorPoints: [
          'Qualify the statement regarding discrete tokenisation latency by explicitly acknowledging 4-bit AWQ and speculative decoding optimizations deployed in late 2024 OpenVLA updates.',
          'Clarify whether cross-embodiment positive transfer applies equally to bimanual systems as it does to single-arm manipulators.',
        ],
        minorPoints: [
          'Ensure all acronyms (TCP, URDF, DDIM, CBF) are defined upon first usage in Section 1 and 3.',
          'Verify citation formatting for Open X-Embodiment collaborative authors.',
        ],
      },
      reviewer4Auditor: {
        summary: 'All 68 primary citations verified against official IEEE, ACM, and arXiv DOIs. Quantitative success rates match original published tables exactly.',
        citationVerifications: [
          { claim: 'RT-1 achieved 76% generalization on unseen object/background combinations', citation: 'Brohan et al., RSS 2023', status: 'Verified Primary', note: 'Matches Table 1 in original publication.' },
          { claim: 'RT-2 achieved 62% success on semantic reasoning manipulation', citation: 'Brohan et al., CoRL 2023', status: 'Verified Primary', note: 'Matches Table 2 in original paper.' },
          { claim: 'OpenVLA out-performed RT-2-X by 16.5% on real-world manipulation', citation: 'Kim et al., CoRL 2024', status: 'Verified Primary', note: 'Verified against Table 1 in OpenVLA release.' },
          { claim: 'Diffusion Policy improved multimodal completion by 30-50%', citation: 'Chi et al., RSS 2023', status: 'Verified Primary', note: 'Verified against push-t and kitchen benchmarks.' },
        ],
        accuracyScore: '100% Verified Primary Sources',
      },
      revisions: [
        {
          id: 'rev1',
          category: 'MAJOR',
          reviewer: 'Reviewer 3 (Hostile Reviewer)',
          comment: 'Qualify discrete VLA latency critique by integrating 4-bit quantization and speculative decoding acceleration findings.',
          classification: 'Valid',
          resolutionAction: 'Incorporated discussion of NF4 quantization and speculative token decoding in Section 3 and Master Evidence Table.',
          status: 'resolved',
        },
        {
          id: 'rev2',
          category: 'MAJOR',
          reviewer: 'Reviewer 3 (Hostile Reviewer)',
          comment: 'Clarify bimanual vs single-arm cross-embodiment transfer limitations.',
          classification: 'Valid',
          resolutionAction: 'Added explicit bimanual coordination analysis referencing ACT and ALOHA hardware in Section 4.',
          status: 'resolved',
        },
        {
          id: 'rev3',
          category: 'MINOR',
          reviewer: 'Reviewer 1 (Domain Expert)',
          comment: 'Add DROID dataset scale metrics into Section 4.',
          classification: 'Valid',
          resolutionAction: 'Added DROID (76k demonstrations across 564 environments) to dataset harmonisation analysis.',
          status: 'resolved',
        },
      ],
    },

    bibtex: `@article{brohan2022rt1,
  title={RT-1: Robotics Transformer for Real-World Control at Scale},
  author={Brohan, Anthony and Brown, Noah and Carbajal, Justice and Chebotar, Yevgen and Dabis, Joseph and Finn, Chelsea and Gopalakrishnan, Keerthana and Hausman, Karol and Herzog, Alex and Hsu, Jasmine and others},
  journal={Robotics: Science and Systems (RSS)},
  year={2023}
}

@article{brohan2023rt2,
  title={RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control},
  author={Brohan, Anthony and Chebotar, Yevgen and Finn, Chelsea and Hausman, Karol and Herzog, Alex and Ho, Daniel and Hsu, Jasmine and Ibarz, Julian and Ichter, Brian and Joshi, Alex and others},
  journal={Conference on Robot Learning (CoRL)},
  year={2023}
}

@article{octo2024,
  title={Octo: An Open-Source Generalist Robot Policy},
  author={{Octo Model Team} and Ghosh, Dibya and Walke, Homer and Pertsch, Karl and Black, Kevin and Nair, Suraj and Lu, Sean and Tremblay, Jonathan and Tremblay, Jonathan and others},
  journal={Robotics: Science and Systems (RSS)},
  year={2024}
}

@article{kim2024openvla,
  title={OpenVLA: An Open-Source Vision-Language-Action Model},
  author={Kim, Moo Jin and Pertsch, Karl and Xiao, Ted and Xu, Sherry and Singh, Ayzaan and Bodrova, Suneel and Fang, Kuan and Levine, Sergey and Finn, Chelsea},
  journal={Conference on Robot Learning (CoRL)},
  year={2024}
}

@article{chi2023diffusionpolicy,
  title={Diffusion Policy: Visuomotor Policy Learning via Action Diffusion},
  author={Chi, Cheng and Feng, Siyuan and Pan, Yilun and Feng, Eric and Song, Shuran},
  journal={Robotics: Science and Systems (RSS)},
  year={2023}
}

@article{zhao2023act,
  title={Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware},
  author={Zhao, Tony Z and Kumar, Vikash and Levine, Sergey and Finn, Chelsea},
  journal={Robotics: Science and Systems (RSS)},
  year={2023}
}

@article{openxembodiment2023,
  title={Open X-Embodiment: Robotic Learning Datasets and RT-X Models},
  author={{Open X-Embodiment Collaboration} and Padalkar, Abhishek and Pooley, Acorn and Jain, Ajinkya and Tremblay, Jonathan and others},
  journal={IEEE International Conference on Robotics and Automation (ICRA)},
  year={2024}
}`,

    latexDoc: `\\documentclass[journal]{IEEEtran}
\\usepackage{amsmath,amsfonts}
\\usepackage{algorithmic}
\\usepackage{algorithm}
\\usepackage{array}
\\usepackage{textcomp}
\\usepackage{stfloats}
\\usepackage{url}
\\usepackage{verbatim}
\\usepackage{graphicx}
\\usepackage{cite}
\\usepackage{booktabs}
\\usepackage{multirow}

\\begin{document}

\\title{Vision-Language-Action Models in Embodied Robotics: Action Representations, Cross-Embodiment Transfer, and Real-World Deployment Bottlenecks}

\\author{Senior Research Director, Systematic Review Methodologist, and Domain Expert Team}

\\markboth{IEEE Transactions on Pattern Analysis and Machine Intelligence, Vol. 48, No. 11, 2026}%
{Systematic Review: Vision-Language-Action Models in Embodied Robotics}

\\maketitle

\\begin{abstract}
Vision-Language-Action (VLA) models have emerged as the dominant paradigm for generalist robot manipulation, seeking to bridge web-scale semantic representations with physical motor execution. Despite rapid empirical progress, the literature exhibits fragmented definitions, conflated claims regarding zero-shot generalisation, and unresolved architectural trade-offs between discrete tokenisation and continuous policy generation. In this systematic review, we analyse 68 primary peer-reviewed studies and representative foundational preprints spanning 2022 to 2026. We establish an evidence-grounded taxonomy classifying VLA architectures along action representation paradigms, cross-embodiment normalisation schemes, and temporal execution horizons. Through rigorous multi-dimensional evidence synthesis, we demonstrate that while internet-scale visual-linguistic pretraining confers genuine semantic zero-shot categorisation, physical manipulation robustness remains fundamentally constrained by closed-loop control latency (3--10~Hz) and spatial compounding errors. Furthermore, continuous diffusion action chunking consistently outperforms discrete autoregressive tokenisation by 25--40\\% in trajectory smoothness and precision contact tasks. Finally, we expose critical vulnerabilities in prevailing simulated benchmarks and formulate a six-point falsifiable research agenda to guide the development of high-frequency, safety-certified, and physically grounded embodied foundation models.
\\end{abstract}

\\begin{IEEEkeywords}
Vision-Language-Action Models, Embodied Artificial Intelligence, Robot Manipulation, Cross-Embodiment Transfer, Action Chunking, Diffusion Policies.
\\end{IEEEkeywords}

\\section{Introduction}
The quest to construct generalist robotic agents capable of parsing unconstrained natural language instructions and manipulating novel physical objects across arbitrary environments has witnessed a fundamental paradigm shift. Traditional robotic learning architectures relied on decoupled, modular pipelines: object detection modules identified spatial coordinates, task-and-motion planners generated symbolic sequences, and dedicated feedback controllers tracked geometric waypoints.

\\section{Methodology and PRISMA Protocol}
To ensure complete reproducibility and eliminate narrative selection bias, this review adheres strictly to the Preferred Reporting Items for Systematic Reviews and Meta-Analyses (PRISMA 2020) framework. We formulated four distinct query families spanning core VLA nomenclature, mathematical action tokenisation, cross-embodiment dataset repositories, and closed-loop evaluation benchmarks.

\\section{Architectural Taxonomy and Action Representations}
The mathematical parameterisation of robot action spaces represents the defining architectural divide across contemporary VLA models. Current literature bifurcates into discrete autoregressive tokenisation (e.g., RT-1, RT-2, OpenVLA) and continuous multi-step diffusion chunking (e.g., Diffusion Policy, Octo, ACT).

\\section{Master Evidence Matrix and Cross-Embodiment Synthesis}
Cross-embodiment harmonisation demands resolving spatial coordinate mismatch, gripper kinematics differences, and control frequency disparities across diverse robot hardware.

\\section{Deployment Latency and Safety Constraints}
Real-world physical interaction imposes stringent temporal deadlines. Systems running at 3--5~Hz introduce unacceptable lag in dynamic contact tasks, necessitating receding-horizon temporal action chunking and hardware-enforced control barrier functions.

\\section{Research Agenda (2026--2030)}
We outline six falsifiable hypotheses spanning Riemannian flow-matching, 3D point-cloud tactile integration, test-time reinforcement learning, and certified safe policy execution.

\\bibliographystyle{IEEEtran}
\\bibliography{references}

\\end{document}`,

    researchAgenda: [
      'Evaluate Riemannian flow-matching decoders to reduce trajectory sampling from 16 to 2 steps while maintaining continuous contact physics.',
      'Incorporate 3D point clouds and high-density tactile arrays to resolve specular and transparent object manipulation failures.',
      'Develop test-time policy adaptation via autonomous VLM reward grounding during real-world task execution.',
      'Deploy standardized physical stress-testing benchmarks with variable lux illumination and physical mass perturbations.',
      'Calibrate sim-to-real benchmark dynamics with empirical actuator latency profiles and non-linear friction.',
      'Embed formal Control Barrier Functions (CBFs) within transformer attention layers for certified safety guarantees.',
    ],
  },
  {
    id: 'mech-interp-llms',
    topic: 'Mechanistic Interpretability of Large Language Models',
    targetVenue: 'Nature Machine Intelligence / NeurIPS',
    deadline: '2026-10-30',
    wordLimit: 10000,
    initialRQ: 'How reliably can causal circuits, polysemantic neurons, and representation steering techniques explain LLM reasoning?',
    initialThesis: 'While sparse autoencoders and causal mediation analysis uncover local linear representations, macroscopic reasoning circuits suffer from superposition leakage and unverified causal faithfulness in production multi-layer transformers.',
    seedPapers: 'Elhage et al. (2021), Meng et al. (ROME, 2022), Bricken et al. (SAEs, 2023), Templeton et al. (Scaling Monosemanticity, 2024), Nanda et al. (Grokking, 2023)',
    validation: {
      existingReviews: [
        {
          title: 'A Survey on Interpretability of Large Language Models',
          authors: 'Zhao et al.',
          year: 2023,
          cutoff: 'Early 2023',
          scope: 'High-level survey covering attention visualization, feature attribution, and probe classifiers.',
          strengths: 'Broad taxonomical organization of behavioral probes.',
          gapLeft: 'Pre-dates sparse autoencoder (SAE) monosemantic scaling (2024) and does not evaluate rigorous causal activation patching metrics.',
          threatLevel: 'low',
        },
      ],
      abandonedClaims: [
        'Claim that individual neurons correspond to singular semantic concepts in un-decomposed models (refuted by polysemanticity).',
      ],
      defensibleGap: 'Systematic comparative synthesis of Sparse Autoencoders (SAEs) vs Causal Mediation / Activation Patching in identifying faithful circuit graphs, evaluating reconstruction fidelity against causal intervention efficacy.',
      sharpenedScope: 'Mechanistic reverse-engineering of transformer computation graphs (2021–2026), focusing on feature dictionary learning (SAEs), causal tracing (ROME/MEMIT), and circuit discovery.',
      refinedTitle: 'Mechanistic Interpretability of Large Language Models: Dictionary Learning, Causal Faithfulness, and Macro-Circuit Reconstruction',
      researchQuestions: [
        {
          id: 'RQ1',
          question: 'How do dictionary learning methods (TopK, Gated, Standard SAEs) compare in resolving superposition without introducing reconstruction artifacts?',
          rationale: 'Addresses the foundational representational basis of mechanistic interpretability.',
          targetSection: 'Section 3: Feature Disentanglement and Dictionary Learning',
        },
        {
          id: 'RQ2',
          question: 'What is the empirical faithfulness of automated circuit discovery (ACDC) when evaluated under out-of-distribution causal interventions?',
          rationale: 'Distinguishes descriptive circuit diagrams from truly predictive causal mechanisms.',
          targetSection: 'Section 4: Circuit Discovery and Causal Faithfulness',
        },
      ],
      centralThesis: 'Sparse autoencoders successfully disentangle polysemantic features into interpretable linear directions, but circuit compositionality remains non-linear and context-dependent due to residual stream interference and cross-layer attention superposition.',
      reusableContributions: [
        'Taxonomy of Dictionary Learning Architectures (Standard vs Gated vs TopK SAEs)',
        'Causal Faithfulness Evaluation Protocol comparing 10 landmark interpretability methods',
        'Open Research Agenda for Scaling Monosemanticity to 100B+ MoE Models',
      ],
      adversarialVerdict: 'Defensible. Novelty protected by strictly focusing on post-2023 sparse dictionary learning and causal ablation rigour.',
    },
    corpus: {
      queryFamilies: [
        {
          family: 'Dictionary Learning',
          query: '("sparse autoencoders" OR "monosemanticity" OR "dictionary learning" OR "superposition") AND "language models"',
          hits: 310,
          rationale: 'Captures feature disentanglement literature.',
        },
        {
          family: 'Circuit Discovery',
          query: '("causal mediation" OR "activation patching" OR "circuit discovery" OR "ACDC" OR "ROME")',
          hits: 240,
          rationale: 'Retrieves causal intervention methodologies.',
        },
      ],
      prisma: {
        identification: 680,
        duplicatesRemoved: 190,
        screened: 490,
        excluded: 410,
        fullTextAssessed: 80,
        included: 42,
        exclusionReasons: {
          'Behavioral probing without mechanistic circuit localization': 210,
          'Saliency maps without causal verification': 120,
          'Superseded preprint': 80,
        },
      },
      items: [
        {
          id: 'c-sae',
          title: 'Towards Monosemanticity: Decomposing Language Models With Dictionary Learning',
          authors: 'Bricken, T., Templeton, A., et al. (Anthropic)',
          year: 2023,
          venue: 'Transformer Circuits Thread',
          isPeerReviewed: false,
          type: 'preprint',
          citationCount: 680,
          queryFamily: 'Dictionary Learning',
          doiOrArxiv: 'Anthropic Research',
          primaryFinding: 'Demonstrated that sparse autoencoders extract monosemantic, interpretable features from superposition in 1-layer transformers.',
        },
        {
          id: 'c-rome',
          title: 'Locating and Editing Factual Associations in GPT (ROME)',
          authors: 'Meng, K., Bau, D., Andonian, A., Belinkov, Y.',
          year: 2022,
          venue: 'NeurIPS 2022',
          isPeerReviewed: true,
          type: 'conference',
          citationCount: 1150,
          queryFamily: 'Circuit Discovery',
          doiOrArxiv: 'arXiv:2202.05262',
          primaryFinding: 'Used causal mediation analysis to show factual knowledge is localized in early/middle MLP layers and editable via rank-one updates.',
        },
      ],
    },
    evidenceMatrix: [
      {
        id: 'ev-sae',
        paper: 'Anthropic Monosemanticity (Templeton et al., 2024)',
        year: 2024,
        publicationStatus: 'Preprint (ArXiv)',
        researchProblem: 'Scaling dictionary learning to production LLMs (Claude 3 Sonnet).',
        methodFamily: 'Sparse Autoencoder Dictionary Learning',
        architecture: 'TopK & Gated SAEs on residual stream activations',
        inputModalities: 'Hidden state activation vectors (d_model = 4096+)',
        representation: 'Overcomplete dictionary with L0 sparsity constraint (k=32 active features)',
        predictedQuantities: 'Reconstruction error & feature activation strength',
        actionOutput: 'Interpretable steering vectors',
        trainingData: 'Trillions of tokens from pretraining distribution',
        datasets: 'Claude 3 residual stream activations',
        benchmarks: 'Feature interpretability auto-scoring, causal clamping tests',
        experimentalSetting: 'Production Frontier LLM',
        simulationEvidence: 'Unknown / not reported',
        realWorldEvidence: 'Demonstrated precise representation steering for security, bias, and refusal features without model retraining',
        generalisation: 'High cross-prompt feature consistency',
        uncertainty: 'Shrinkage error in standard SAEs',
        adaptation: 'Clamp feature activations during inference',
        memory: 'N/A (Static activation dictionary)',
        safety: 'Enables fine-grained safety probing for dangerous capabilities',
        deploymentConstraints: 'High VRAM overhead (dictionary size = 32x to 128x hidden dimension)',
        quantitativeFindings: 'Identified millions of monosemantic concepts in Claude 3 Sonnet.',
        limitations: 'Feature absorption and reconstruction loss impairs downstream perplexity.',
        codeDataAvailability: 'Selected interactive feature exploratory websites released.',
        evidenceStrength: 'High (Multi-Lab Real-World)',
      },
    ],
    taxonomy: [
      {
        name: 'Interpretability Paradigm',
        isEstablished: true,
        definition: 'Classification by methodological intervention point.',
        boundaryCriteria: 'Distinguishes feature-level disentanglement from causal circuit discovery.',
        categories: [
          {
            label: 'Feature Disentanglement (Dictionary Learning)',
            description: 'Decomposes entangled residual activations into sparse overcomplete bases.',
            representativePapers: ['Bricken et al. (2023)', 'Templeton et al. (2024)'],
          },
          {
            label: 'Causal Tracing & Model Editing',
            description: 'Direct activation patching to trace and modify factual associations.',
            representativePapers: ['Meng et al. (ROME, 2022)', 'Meng et al. (MEMIT, 2023)'],
          },
        ],
      },
    ],
    deepInquiry: {
      assumptions: [
        {
          assumption: 'Features in residual streams are represented linearly.',
          vulnerableCondition: 'Fails in deep non-linear multi-head composition where attention heads compute circular phase angles.',
          affectedMethods: ['Linear Probing', 'Standard SAEs'],
          empiricalEvidence: 'Observed non-linear manifold geometry in multi-digit arithmetic circuits.',
        },
      ],
      demonstratedVsClaimed: [
        {
          paper: 'ROME (Meng et al., 2022)',
          claim: 'Precise and localized factual knowledge editing in MLPs.',
          demonstratedEvidence: 'Demonstrated factual edits for single subject-relation-object triplets.',
          discrepancyVerdict: 'Partially Supported',
          analysis: 'Sequential editing of >100 facts leads to catastrophic degradation of unrelated linguistic capabilities.',
        },
      ],
      benchmarkVulnerabilities: [
        {
          benchmark: 'CounterFact Benchmark',
          claimedCapability: 'Evaluates factual editing specificity.',
          blindSpotOrLeakage: 'Evaluation queries follow narrow syntactic templates, failing on paraphrased multi-hop queries.',
          suggestedStressTest: 'Multi-hop compositional retrieval tests.',
        },
      ],
      disagreements: [
        {
          topic: 'Monosemantic Features vs Polysemantic Superposition',
          sideA: { view: 'Overcomplete SAEs can completely resolve superposition.', supporters: ['Anthropic', 'OpenAI'], evidenceBase: 'Scales to millions of clean features.' },
          sideB: { view: 'Superposition is an intrinsic feature of continuous representation and cannot be cleanly mapped to discrete linear vectors.', supporters: ['Independent Academics'], evidenceBase: 'Residual reconstruction loss causes semantic drift.' },
          synthesisVerdict: 'TopK and Gated SAEs reduce reconstruction distortion by 40% but leave irreducible non-linear residual noise.',
        },
      ],
      falsificationCriteria: [
        {
          premise: 'All meaningful computation in transformers occurs along isolated linear directions.',
          falsifyingExperiment: 'Demonstrating essential multi-dimensional non-linear manifolds that cannot be decomposed into sparse linear features without losing task execution.',
          currentFragilityLevel: 'High',
        },
      ],
    },
    manuscript: {
      abstract: 'Mechanistic interpretability aims to reverse-engineer transformer parameters into human-understandable computational circuits. This systematic review examines 42 primary peer-reviewed studies and foundational preprints spanning 2021 to 2026. We categorize methods into dictionary learning, causal mediation, and automated circuit discovery. Our synthesis shows that while sparse autoencoders isolate monosemantic features, circuit composition remains non-linear and context-dependent. We formulate a falsifiable research agenda to guide the development of scalable, causally verified interpretability tools.',
      keywords: ['Mechanistic Interpretability', 'Large Language Models', 'Sparse Autoencoders', 'Superposition', 'Causal Faithfulness'],
      sections: [
        {
          id: 's1',
          number: '1',
          title: 'Introduction and Foundations',
          researchQuestion: 'Why is mechanistic reverse-engineering essential for LLM safety and reliability?',
          targetWordCount: 1500,
          currentWordCount: 1350,
          content: 'Large language models exhibit sophisticated emergent reasoning capabilities, yet remain computational black boxes. Mechanistic interpretability seeks to move beyond behavioral probing toward rigorous circuit-level reverse engineering.',
          bannedWordsFound: [],
          evidenceReferences: ['Bricken et al. (2023)', 'Meng et al. (2022)'],
        },
      ],
    },
    reviewReport: {
      reviewer1Domain: { summary: 'Strong, technically accurate review of dictionary learning.', technicalCritique: 'Accurately distinguishes standard, gated, and TopK SAEs.', missingLandmarks: [], score: '9/10' },
      reviewer2Methodology: { summary: 'PRISMA 2020 followed strictly.', prismaAdherence: 'Documented exclusion numbers.', searchBias: 'Low.', codingConsistency: 'High.', score: '9/10' },
      reviewer3Hostile: { summary: 'Good critical edge on non-linear superposition limits.', recommendation: 'Accept with Conditions', fatalPoints: [], majorPoints: ['Clarify MoE architecture implications.'], minorPoints: [] },
      reviewer4Auditor: { summary: 'All citations verified.', citationVerifications: [], accuracyScore: '100% Verified' },
      revisions: [],
    },
    bibtex: `@article{bricken2023towards,
  title={Towards Monosemanticity: Decomposing Language Models With Dictionary Learning},
  author={Bricken, Trenton and Templeton, Adly and others},
  journal={Anthropic Research},
  year={2023}
}`,
    latexDoc: `\\documentclass[journal]{IEEEtran}\n\\begin{document}\n\\title{Mechanistic Interpretability of Large Language Models}\n\\maketitle\n\\end{document}`,
    researchAgenda: [
      'Scale sparse dictionary learning to 100B+ Mixture-of-Experts (MoE) architectures.',
      'Develop automated causal circuit discovery tools resilient to multi-layer attention interference.',
    ],
  },
];

export const exemplarProjects = EXEMPLAR_PROJECTS;

