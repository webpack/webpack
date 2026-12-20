## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,19] :[19,20] num[21,22] }[23,24] ;[24,25] function[26,34] name[35,38] ([38,39] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] ([55,56] string[56,61|57,60]="key" )[61,62] ;[62,63] return[65,71] string[72,78|73,77]="name" ;[78,79] }[80,81] name[82,89] .[89,90] name[90,93] ([93,94] name[94,100] [[100,101] name[101,104] ([104,105] )[105,106] ][106,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,10] name="holder"
      init: ObjectExpression[13,24]
        properties: Property[15,22] kind="init"
          key: Identifier[15,19] name="name"
          value: Literal[21,22] value=1 raw="1"
  body[1]: FunctionDeclaration[26,81]
    id: Identifier[35,38] name="key"
    body: BlockStatement[41,81]
      body[0]: ExpressionStatement[44,63]
        expression: CallExpression[44,62]
          callee: MemberExpression[44,55]
            object: Identifier[44,51] name="console"
            property: Identifier[52,55] name="log"
          arguments: Literal[56,61] value="key" raw="\"key\""
      body[1]: ReturnStatement[65,79]
        argument: Literal[72,78] value="name" raw="\"name\""
  body[2]: ExpressionStatement[82,109]
    expression: CallExpression[82,108]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments: MemberExpression[94,107] computed
        object: Identifier[94,100] name="holder"
        property: CallExpression[101,106]
          callee: Identifier[101,104] name="key"
```

## prints {"mode":"beautify"}: code

```
var holder = { name: 1 };
function key() {
  console.log("key");
  return "name";
}
console.log(holder[key()]);
```

## prints {"mode":"minify"}: code

```
var holder={name:1};function key(){console.log("key");return"name"}console.log(holder[key()]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log({name:1}[console.log("key"),"name"]);
```

## prints {"mode":"copy"}: code

```
var holder = { name: 1 };
function key() {
	console.log("key");
	return "name";
}
console.log(holder[key()]);

```
