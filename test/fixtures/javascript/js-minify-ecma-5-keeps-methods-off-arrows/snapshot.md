## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,20] ([20,21] )[21,22] {[23,24] return[27,33] num[34,35] ;[35,36] }[38,39] }[40,41] ;[41,42] name[43,50] .[50,51] name[51,54] ([54,55] name[55,61] .[61,62] name[62,66] ([66,67] )[67,68] )[68,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="var"
    declarations: VariableDeclarator[4,41]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,41]
        properties: Property[16,39] method kind="init"
          key: Identifier[16,20] name="read"
          value: FunctionExpression[20,39]
            body: BlockStatement[23,39]
              body: ReturnStatement[27,36]
                argument: Literal[34,35] value=1 raw="1"
  body[1]: ExpressionStatement[43,70]
    expression: CallExpression[43,69]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments: CallExpression[55,68]
        callee: MemberExpression[55,66]
          object: Identifier[55,61] name="object"
          property: Identifier[62,66] name="read"
```

## prints {"mode":"beautify"}: code

```
var object =
  {
    read() {
      return 1;
    }
  };
console.log(object.read());
```

## prints {"mode":"minify"}: code

```
var object={read(){return 1}};console.log(object.read());
```

## prints {"print":"jsMinify","compress":{},"ecma":5}: code

```
var object={read(){return 1}};console.log(object.read());
```

## prints {"print":"jsMinify","compress":{},"ecma":2015}: code

```
var object={read:()=>1};console.log(object.read());
```

## prints {"mode":"copy"}: code

```
var object = {
	read() {
		return 1;
	}
};
console.log(object.read());

```
