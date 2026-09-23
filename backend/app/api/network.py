from fastapi import APIRouter

from app.models.network_features import NetworkFeatures
from app.models.network_observation import NetworkObservation
from app.services.network_service import network_observation_service


router = APIRouter(
    prefix="/network",
    tags=["Network"],
)


@router.get("/observations", response_model=list[NetworkObservation])
def get_network_observations():
    return network_observation_service.get_observations()


@router.get("/features", response_model=list[NetworkFeatures])
def get_network_features():
    return network_observation_service.get_features()
