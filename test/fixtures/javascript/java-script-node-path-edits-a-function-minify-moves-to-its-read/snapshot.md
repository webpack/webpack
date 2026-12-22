## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] name[18,19] )[19,20] ;[20,21] function[23,31] name[32,33] ([33,34] name[34,35] )[35,36] {[37,38] name[41,42] ([42,43] )[43,44] ;[44,45] }[47,48] }[49,50] )[50,51] ([51,52] )[52,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: CallExpression[0,53]
      callee: FunctionExpression[1,50]
        body: BlockStatement[13,50]
          body[0]: ExpressionStatement[16,21]
            expression: CallExpression[16,20]
              callee: Identifier[16,17] name="g"
              arguments: Identifier[18,19] name="h"
          body[1]: FunctionDeclaration[23,48]
            id: Identifier[32,33] name="h"
            params: Identifier[34,35] name="o"
            body: BlockStatement[37,48]
              body: ExpressionStatement[41,45]
                expression: CallExpression[41,44]
                  callee: Identifier[41,42] name="o"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    g(h);
    function h(o) {
      o();
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){g(h);function h(o){o()}})();
```

## prints {"mode":"copy"}: code

```
(function () {
	g(h);
	function h(o) {
		o();
	}
})();

```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"o","do":"setName","args":["p"]}]}}: code

```
g(function(o){o()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"o","do":"setName","args":["p"]}]}}: visits

```
Identifier[16,17]
Identifier[18,19]
Identifier[32,33]
Identifier[34,35] !setName: javascript syntax: path.setName() edits a node the print already wrote, inside a function moved to where it is read
Identifier[41,42] !setName: javascript syntax: path.setName() edits a node the print already wrote, inside a function moved to where it is read
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
g(function(o){o()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["FunctionDeclaration"],"exit":false}}: code

```
g(function(o){o()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["FunctionDeclaration"],"exit":false}}: visits

```
FunctionDeclaration[23,48]
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"h","nth":0,"do":"setName","args":["p",{"node":"ancestor:2 body:1 body body:0 expression callee"}]}]}}: code

```
g(function(o){o()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"h","nth":0,"do":"setName","args":["p",{"node":"ancestor:2 body:1 body body:0 expression callee"}]}]}}: visits

```
Identifier[16,17]
Identifier[18,19] !setName: javascript syntax: path.setName() edits a node the print already wrote, inside a function moved to where it is read
Identifier[32,33]
Identifier[34,35]
Identifier[41,42]
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"h","nth":0,"do":"insert","args":["after",{"node":"ancestor:2 body:1 body body:0"},{"node":"ancestor:1"}]}]}}: code

```
g(function(o){o()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"h","nth":0,"do":"insert","args":["after",{"node":"ancestor:2 body:1 body body:0"},{"node":"ancestor:1"}]}]}}: visits

```
Identifier[16,17]
Identifier[18,19] !insert: javascript syntax: path.insert() edits a node the print already wrote, inside a function moved to where it is read
Identifier[32,33]
Identifier[34,35]
Identifier[41,42]
```
