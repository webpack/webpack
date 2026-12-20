## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] try[10,13] {[14,15] name[17,21] =[22,23] name[24,25] ==/!=/===/!==[26,29] {[30,31] }[31,32] +/-[33,34] num[35,36] ;[36,37] }[38,39] catch[40,45] ([46,47] name[47,52] )[52,53] {[54,55] name[57,61] =[62,63] name[64,69] .[69,70] name[70,74] ;[74,75] }[76,77] name[78,85] .[85,86] name[86,89] ([89,90] name[90,94] )[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="seen"
  body[1]: TryStatement[10,77]
    block: BlockStatement[14,39]
      body: ExpressionStatement[17,37]
        expression: AssignmentExpression[17,36] operator="="
          left: Identifier[17,21] name="seen"
          right: BinaryExpression[24,36] operator="!=="
            left: Identifier[24,25] name="M"
            right: BinaryExpression[30,36] operator="-"
              left: ObjectExpression[30,32]
              right: Literal[35,36] value=0 raw="0"
    handler: CatchClause[40,77]
      param: Identifier[47,52] name="error"
      body: BlockStatement[54,77]
        body: ExpressionStatement[57,75]
          expression: AssignmentExpression[57,74] operator="="
            left: Identifier[57,61] name="seen"
            right: MemberExpression[64,74]
              object: Identifier[64,69] name="error"
              property: Identifier[70,74] name="name"
  body[2]: ExpressionStatement[78,96]
    expression: CallExpression[78,95]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments: Identifier[90,94] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen;
try {
  seen = M !== {} - 0;
} catch (error) {
  seen = error.name;
}
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen;try{seen=M!=={}-0}catch(error){seen=error.name}console.log(seen);
```

## prints {"mode":"minify","compress":false,"mangle":true}: code

```
var seen;try{seen=M!=={}-0}catch(e){seen=e.name}console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen;
try {
	seen = M !== {} - 0;
} catch (error) {
	seen = error.name;
}
console.log(seen);

```
