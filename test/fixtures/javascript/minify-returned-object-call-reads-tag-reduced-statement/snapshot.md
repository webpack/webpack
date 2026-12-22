## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] {[29,30] name[33,34] :[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[53,59] {[60,61] name[66,67] :[67,68] function[69,77] ([78,79] )[79,80] {[81,82] name[88,95] .[95,96] name[96,99] ([99,100] this[100,104] .[104,105] name[105,106] )[106,107] ;[107,108] }[113,114] ,[114,115] name[120,121] :[121,122] num[123,125] }[129,130] ;[130,131] }[134,135] }[137,138] ;[138,139] name[141,147] .[147,148] name[148,149] ([149,150] )[150,151] .[151,152] name[152,153] `[153,154] template[154,157] `[157,158] ;[158,159] }[160,161] )[161,162] ([162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body: ExpressionStatement[0,165]
    expression: CallExpression[0,164]
      callee: FunctionExpression[1,161]
        body: BlockStatement[13,161]
          body[0]: VariableDeclaration[16,139] kind="var"
            declarations: VariableDeclarator[20,138]
              id: Identifier[20,26] name="object"
              init: ObjectExpression[29,138]
                properties: Property[33,135] kind="init"
                  key: Identifier[33,34] name="p"
                  value: FunctionExpression[36,135]
                    body: BlockStatement[48,135]
                      body: ReturnStatement[53,131]
                        argument: ObjectExpression[60,130]
                          properties[0]: Property[66,114] kind="init"
                            key: Identifier[66,67] name="a"
                            value: FunctionExpression[69,114]
                              body: BlockStatement[81,114]
                                body: ExpressionStatement[88,108]
                                  expression: CallExpression[88,107]
                                    callee: MemberExpression[88,99]
                                      object: Identifier[88,95] name="console"
                                      property: Identifier[96,99] name="log"
                                    arguments: MemberExpression[100,106]
                                      object: ThisExpression[100,104]
                                      property: Identifier[105,106] name="x"
                          properties[1]: Property[120,125] kind="init"
                            key: Identifier[120,121] name="x"
                            value: Literal[123,125] value=21 raw="21"
          body[1]: ExpressionStatement[141,159]
            expression: TaggedTemplateExpression[141,158]
              tag: MemberExpression[141,153]
                object: CallExpression[141,151]
                  callee: MemberExpression[141,149]
                    object: Identifier[141,147] name="object"
                    property: Identifier[148,149] name="p"
                property: Identifier[152,153] name="a"
              quasi: TemplateLiteral[153,158]
                quasis: TemplateElement[154,157] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var object = {
      p: function () {
        return {
          a: function () {
            console.log(this.x);
          },
          x: 21,
        };
      },
    };
    object.p().a`tag`;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var object={p:function(){return{a:function(){console.log(this.x)},x:21}}};object.p().a`tag`})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:21}).a`tag`;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:21}).a`tag`;
```

## prints {"mode":"copy"}: code

```
(function () {
	var object = {
		p: function () {
			return {
				a: function () {
					console.log(this.x);
				},
				x: 21
			};
		}
	};
	object.p().a`tag`;
})();

```
