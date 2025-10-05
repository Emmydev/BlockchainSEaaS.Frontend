namespace BlockchainSEaaS.Frontend.Contract.Response
{
	public class SensorDetails
	{
		public int sensorId { get; set; }
		public string name { get; set; }
		public string type { get; set; }
		public string location { get; set; }
		public string clientSecret { get; set; }
		public DateTime createdAt { get; set; }
	}
}
