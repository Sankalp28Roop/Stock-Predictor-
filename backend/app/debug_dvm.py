import sys
sys.path.append("/Users/sankalpswaroop/Downloads/Stock Market Predictor/backend/app")

from analytics.dvm import DVMScoringEngine

try:
    engine = DVMScoringEngine("TSLA")
    res = engine.compute_dvm_scores()
    print("SUCCESS:", res)
except Exception as e:
    import traceback
    print("ERROR:")
    traceback.print_exc()
