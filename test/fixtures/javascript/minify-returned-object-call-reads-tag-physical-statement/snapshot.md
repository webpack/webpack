## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] ([16,17] {[17,18] name[21,22] :[22,23] function[24,32] ([33,34] )[34,35] {[36,37] name[41,48] .[48,49] name[49,52] ([52,53] this[53,57] .[57,58] name[58,59] )[59,60] ;[60,61] }[64,65] ,[65,66] name[69,70] :[70,71] num[72,74] }[76,77] )[77,78] .[78,79] name[79,80] `[80,81] template[81,84] `[84,85] ;[85,86] }[87,88] )[88,89] ([89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: FunctionExpression[1,88]
        body: BlockStatement[13,88]
          body: ExpressionStatement[16,86]
            expression: TaggedTemplateExpression[16,85]
              tag: MemberExpression[16,80]
                object: ObjectExpression[17,77]
                  properties[0]: Property[21,65] kind="init"
                    key: Identifier[21,22] name="a"
                    value: FunctionExpression[24,65]
                      body: BlockStatement[36,65]
                        body: ExpressionStatement[41,61]
                          expression: CallExpression[41,60]
                            callee: MemberExpression[41,52]
                              object: Identifier[41,48] name="console"
                              property: Identifier[49,52] name="log"
                            arguments: MemberExpression[53,59]
                              object: ThisExpression[53,57]
                              property: Identifier[58,59] name="x"
                  properties[1]: Property[69,74] kind="init"
                    key: Identifier[69,70] name="x"
                    value: Literal[72,74] value=17 raw="17"
                property: Identifier[79,80] name="a"
              quasi: TemplateLiteral[80,85]
                quasis: TemplateElement[81,84] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    (
      {
        a: function () {
          console.log(this.x);
        },
        x: 17
      }
    ).a`tag`;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){({a:function(){console.log(this.x)},x:17}).a`tag`})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:17}).a`tag`;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:17}).a`tag`;
```

## prints {"mode":"copy"}: code

```
(function () {
	({
		a: function () {
			console.log(this.x);
		},
		x: 17
	}).a`tag`;
})();

```
