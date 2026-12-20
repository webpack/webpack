## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] {[24,25] name[26,29] :[29,30] num[31,32] }[33,34] ;[34,35] name[37,38] [[38,39] name[39,42] ][42,43] =[44,45] num[46,47] ;[47,48] name[50,57] .[57,58] name[58,61] ([61,62] name[62,66] .[66,67] name[67,76] ([76,77] name[77,78] )[78,79] )[79,80] ;[80,81] }[82,83] )[83,84] ([84,85] )[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,86]
      callee: FunctionExpression[1,83]
        body: BlockStatement[13,83]
          body[0]: VariableDeclaration[16,35] kind="var"
            declarations: VariableDeclarator[20,34]
              id: Identifier[20,21] name="o"
              init: ObjectExpression[24,34]
                properties: Property[26,32] kind="init"
                  key: Identifier[26,29] name="NaN"
                  value: Literal[31,32] value=1 raw="1"
          body[1]: ExpressionStatement[37,48]
            expression: AssignmentExpression[37,47] operator="="
              left: MemberExpression[37,43] computed
                object: Identifier[37,38] name="o"
                property: Identifier[39,42] name="NaN"
              right: Literal[46,47] value=2 raw="2"
          body[2]: ExpressionStatement[50,81]
            expression: CallExpression[50,80]
              callee: MemberExpression[50,61]
                object: Identifier[50,57] name="console"
                property: Identifier[58,61] name="log"
              arguments: CallExpression[62,79]
                callee: MemberExpression[62,76]
                  object: Identifier[62,66] name="JSON"
                  property: Identifier[67,76] name="stringify"
                arguments: Identifier[77,78] name="o"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var o = { NaN: 1 };
    o[NaN] = 2;
    console.log(JSON.stringify(o));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var o={NaN:1};o[NaN]=2;console.log(JSON.stringify(o))})();
```

## prints {"mode":"minify","compress":{"global_defs":{"NaN":7}},"mangle":false}: code

```
!function(){var o={NaN:1};o[7]=2,console.log(JSON.stringify(o))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var o = { NaN: 1 };
	o[NaN] = 2;
	console.log(JSON.stringify(o));
})();

```
