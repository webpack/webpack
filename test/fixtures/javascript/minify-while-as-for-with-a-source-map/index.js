function drain(queue, log) {
	log(queue);
	while (queue.length > 1) log(queue.pop());
	return queue;
}
