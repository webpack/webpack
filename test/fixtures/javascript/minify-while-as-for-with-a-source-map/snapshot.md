## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,25] )[25,26] {[27,28] name[30,33] ([33,34] name[34,39] )[39,40] ;[40,41] while[43,48] ([49,50] name[50,55] .[55,56] name[56,62] </>/<=/>=[63,64] num[65,66] )[66,67] name[68,71] ([71,72] name[72,77] .[77,78] name[78,81] ([81,82] )[82,83] )[83,84] ;[84,85] return[87,93] name[94,99] ;[99,100] }[101,102] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body: FunctionDeclaration[0,102]
    id: Identifier[9,14] name="drain"
    params[0]: Identifier[15,20] name="queue"
    params[1]: Identifier[22,25] name="log"
    body: BlockStatement[27,102]
      body[0]: ExpressionStatement[30,41]
        expression: CallExpression[30,40]
          callee: Identifier[30,33] name="log"
          arguments: Identifier[34,39] name="queue"
      body[1]: WhileStatement[43,85]
        test: BinaryExpression[50,66] operator=">"
          left: MemberExpression[50,62]
            object: Identifier[50,55] name="queue"
            property: Identifier[56,62] name="length"
          right: Literal[65,66] value=1 raw="1"
        body: ExpressionStatement[68,85]
          expression: CallExpression[68,84]
            callee: Identifier[68,71] name="log"
            arguments: CallExpression[72,83]
              callee: MemberExpression[72,81]
                object: Identifier[72,77] name="queue"
                property: Identifier[78,81] name="pop"
      body[2]: ReturnStatement[87,100]
        argument: Identifier[94,99] name="queue"
```

## prints {"mode":"beautify"}: code

```
function drain(queue, log) {
  log(queue);
  while (queue.length > 1) log(queue.pop());
  return queue;
}
```

## prints {"mode":"minify"}: code

```
function drain(queue,log){log(queue);while(queue.length>1)log(queue.pop());return queue}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function drain(queue,log){for(log(queue);queue.length>1;)log(queue.pop());return queue}
```

## prints {"mode":"copy"}: code

```
function drain(queue, log) {
	log(queue);
	while (queue.length > 1) log(queue.pop());
	return queue;
}

```
