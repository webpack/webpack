// Disposing hands the object to an inherited disposer, which can list its keys.
{
	using resource = { first: value(1), second: value(2) };
	log(resource.first, resource.second);
}
