## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] for[16,19] ([20,21] var[21,24] name[25,30] =[31,32] string[33,45|34,44]="use strict" ;[45,46] num[47,48] ;[48,49] )[49,50] ;[50,51] name[53,58] ;[58,59] name[61,68] .[68,69] name[69,72] ([72,73] this[73,77] ==/!=/===/!==[78,81] name[82,91] )[91,92] ;[92,93] }[94,95] )[95,96] ([96,97] )[97,98] ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: ExpressionStatement[0,99]
    expression: CallExpression[0,98]
      callee: FunctionExpression[1,95]
        body: BlockStatement[13,95]
          body[0]: ForStatement[16,51]
            init: VariableDeclaration[21,45] kind="var"
              declarations: VariableDeclarator[25,45]
                id: Identifier[25,30] name="value"
                init: Literal[33,45] value="use strict" raw="\"use strict\""
            test: Literal[47,48] value=0 raw="0"
            body: EmptyStatement[50,51]
          body[1]: ExpressionStatement[53,59]
            expression: Identifier[53,58] name="value"
          body[2]: ExpressionStatement[61,93]
            expression: CallExpression[61,92]
              callee: MemberExpression[61,72]
                object: Identifier[61,68] name="console"
                property: Identifier[69,72] name="log"
              arguments: BinaryExpression[73,91] operator="==="
                left: ThisExpression[73,77]
                right: Identifier[82,91] name="undefined"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var value = "use strict"; 0;) ;
    value;
    console.log(this === undefined);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(var value="use strict";0;);value;console.log(this===undefined)})();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"side_effects":false,"directives":false}}: code

```
!function(){;"use strict";console.log(this===void 0)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"side_effects":false,"directives":false}}: code

```
!function(){;"use strict";console.log(this===void 0)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	for (var value = "use strict"; 0;);
	value;
	console.log(this === undefined);
})();

```
