namespace BlockchainSEaaS.Frontend.Contract.Response
{
	public class SensorReading
	{
		public int SensorDataId { get; set; }
		public int SensorId { get; set; }
		public string SensorName { get; set; }
		public string SensorLocation { get; set; }
		public string SensorType { get; set; }
		public float Value { get; set; }
		public DateTime Timestamp { get; set; }
		public string DataHash { get; set; }
		public string TxHash { get; set; }
		public int BlockNumber { get; set; }
		public bool IsAuthentic { get; set; }
	}
}
