## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] if[11,13] ([14,15] ([15,16] name[16,21] =[22,23] name[24,28] .[28,29] name[29,32] ([32,33] +/-[33,34] num[34,35] )[35,36] )[36,37] ,[37,38] name[39,44] )[44,45] if[47,49] ([50,51] name[51,56] ==/!=/===/!==[57,60] num[61,62] )[62,63] name[64,71] .[71,72] name[72,75] ([75,76] name[76,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="value"
  body[1]: IfStatement[11,83]
    test: SequenceExpression[15,44]
      expressions[0]: AssignmentExpression[16,36] operator="="
        left: Identifier[16,21] name="value"
        right: CallExpression[24,36]
          callee: MemberExpression[24,32]
            object: Identifier[24,28] name="Math"
            property: Identifier[29,32] name="abs"
          arguments: UnaryExpression[33,35] prefix operator="-"
            argument: Literal[34,35] value=2 raw="2"
      expressions[1]: Identifier[39,44] name="value"
    consequent: IfStatement[47,83]
      test: BinaryExpression[51,62] operator="==="
        left: Identifier[51,56] name="value"
        right: Literal[61,62] value=2 raw="2"
      consequent: ExpressionStatement[64,83]
        expression: CallExpression[64,82]
          callee: MemberExpression[64,75]
            object: Identifier[64,71] name="console"
            property: Identifier[72,75] name="log"
          arguments: Identifier[76,81] name="value"
```

## prints {"mode":"beautify"}: code

```
var value;
if (value = Math.abs(-2), value) if (value === 2) console.log(value);
```

## prints {"mode":"minify"}: code

```
var value;if(value=Math.abs(-2),value)if(value===2)console.log(value);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
var value=2;value&&value===2&&console.log(value);
```

## prints {"mode":"copy"}: code

```
var value;
if ((value = Math.abs(-2)), value)
	if (value === 2) console.log(value);

```
