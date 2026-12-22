## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] {[31,32] name[36,37] :[37,38] function[39,47] ([48,49] )[49,50] {[51,52] return[57,63] this[64,68] .[68,69] name[69,70] ;[70,71] }[75,76] ,[76,77] name[81,82] :[82,83] num[84,86] }[89,90] .[90,91] name[91,92] `[92,93] template[93,96] `[96,97] )[99,100] ;[100,101] }[102,103] )[103,104] ([104,105] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,107]
    expression: CallExpression[0,106]
      callee: FunctionExpression[1,103]
        body: BlockStatement[13,103]
          body: ExpressionStatement[16,101]
            expression: CallExpression[16,100]
              callee: MemberExpression[16,27]
                object: Identifier[16,23] name="console"
                property: Identifier[24,27] name="log"
              arguments: TaggedTemplateExpression[31,97]
                tag: MemberExpression[31,92]
                  object: ObjectExpression[31,90]
                    properties[0]: Property[36,76] kind="init"
                      key: Identifier[36,37] name="a"
                      value: FunctionExpression[39,76]
                        body: BlockStatement[51,76]
                          body: ReturnStatement[57,71]
                            argument: MemberExpression[64,70]
                              object: ThisExpression[64,68]
                              property: Identifier[69,70] name="x"
                    properties[1]: Property[81,86] kind="init"
                      key: Identifier[81,82] name="x"
                      value: Literal[84,86] value=18 raw="18"
                  property: Identifier[91,92] name="a"
                quasi: TemplateLiteral[92,97]
                  quasis: TemplateElement[93,96] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log(
      {
        a: function () {
          return this.x;
        },
        x: 18,
      }.a`tag`
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log({a:function(){return this.x},x:18}.a`tag`)})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:18}.a`tag`);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:18}.a`tag`);
```

## prints {"mode":"copy"}: code

```
(function () {
	console.log(
		{
			a: function () {
				return this.x;
			},
			x: 18
		}.a`tag`
	);
})();

```
