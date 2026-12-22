## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] const[26,31] name[32,39] =[40,41] string[42,50|43,49]="hello " +/-[51,52] name[53,59] ;[59,60] return[62,68] name[69,76] ;[76,77] }[78,79] name[80,87] .[87,88] name[88,91] ([91,92] name[92,97] ([97,98] string[98,105|99,104]="world" )[105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,14] name="greet"
    params: Identifier[15,21] name="person"
    body: BlockStatement[23,79]
      body[0]: VariableDeclaration[26,60] kind="const"
        declarations: VariableDeclarator[32,59]
          id: Identifier[32,39] name="message"
          init: BinaryExpression[42,59] operator="+"
            left: Literal[42,50] value="hello " raw="\"hello \""
            right: Identifier[53,59] name="person"
      body[1]: ReturnStatement[62,77]
        argument: Identifier[69,76] name="message"
  body[1]: ExpressionStatement[80,108]
    expression: CallExpression[80,107]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: CallExpression[92,106]
        callee: Identifier[92,97] name="greet"
        arguments: Literal[98,105] value="world" raw="\"world\""
```

## prints {"mode":"beautify"}: code

```
function greet(person) {
  const message = "hello " + person;
  return message;
}
console.log(greet("world"));
```

## prints {"mode":"minify"}: code

```
function greet(person){const message="hello "+person;return message}console.log(greet("world"));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function greet(e){return"hello "+e}console.log(greet("world"));
```

## prints {"mode":"copy"}: code

```
function greet(person) {
	const message = "hello " + person;
	return message;
}
console.log(greet("world"));

```
