## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] var[26,29] name[30,35] ;[35,36] var[38,41] name[42,47] =[48,49] name[50,55] ;[55,56] return[58,64] name[65,70] &&[71,73] name[74,79] .[79,80] name[80,86] ;[86,87] }[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,108] ([108,109] string[109,114|110,113]="abc" )[114,115] ,[115,116] name[117,123] ([123,124] string[124,126|125,125]="" )[126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: FunctionDeclaration[0,89]
    id: Identifier[9,15] name="length"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,89]
      body[0]: VariableDeclaration[26,36] kind="var"
        declarations: VariableDeclarator[30,35]
          id: Identifier[30,35] name="found"
      body[1]: VariableDeclaration[38,56] kind="var"
        declarations: VariableDeclarator[42,55]
          id: Identifier[42,47] name="found"
          init: Identifier[50,55] name="value"
      body[2]: ReturnStatement[58,87]
        argument: LogicalExpression[65,86] operator="&&"
          left: Identifier[65,70] name="found"
          right: MemberExpression[74,86]
            object: Identifier[74,79] name="found"
            property: Identifier[80,86] name="length"
  body[1]: ExpressionStatement[90,129]
    expression: CallExpression[90,128]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments[0]: CallExpression[102,115]
        callee: Identifier[102,108] name="length"
        arguments: Literal[109,114] value="abc" raw="\"abc\""
      arguments[1]: CallExpression[117,127]
        callee: Identifier[117,123] name="length"
        arguments: Literal[124,126] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function length(value) {
  var found;
  var found = value;
  return found && found.length;
}
console.log(length("abc"), length(""));
```

## prints {"mode":"minify"}: code

```
function length(value){var found;var found=value;return found&&found.length}console.log(length("abc"),length(""));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
function length(n){return n&&n.length}console.log(length("abc"),length(""));
```

## prints {"mode":"copy"}: code

```
function length(value) {
	var found;
	var found = value;
	return found && found.length;
}
console.log(length("abc"), length(""));

```
