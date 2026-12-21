## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] {[29,30] name[33,34] :[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[53,59] {[60,61] name[66,67] :[67,68] function[69,77] ([78,79] )[79,80] {[81,82] return[88,94] this[95,99] .[99,100] name[100,101] ;[101,102] }[107,108] ,[108,109] name[114,115] :[115,116] num[117,119] }[123,124] ;[124,125] }[128,129] }[131,132] ;[132,133] name[135,142] .[142,143] name[143,146] ([146,147] name[147,153] .[153,154] name[154,155] ([155,156] )[156,157] .[157,158] name[158,159] `[159,160] template[160,163] `[163,164] )[164,165] ;[165,166] }[167,168] )[168,169] ([169,170] )[170,171] ;[171,172] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body: ExpressionStatement[0,172]
    expression: CallExpression[0,171]
      callee: FunctionExpression[1,168]
        body: BlockStatement[13,168]
          body[0]: VariableDeclaration[16,133] kind="var"
            declarations: VariableDeclarator[20,132]
              id: Identifier[20,26] name="object"
              init: ObjectExpression[29,132]
                properties: Property[33,129] kind="init"
                  key: Identifier[33,34] name="p"
                  value: FunctionExpression[36,129]
                    body: BlockStatement[48,129]
                      body: ReturnStatement[53,125]
                        argument: ObjectExpression[60,124]
                          properties[0]: Property[66,108] kind="init"
                            key: Identifier[66,67] name="a"
                            value: FunctionExpression[69,108]
                              body: BlockStatement[81,108]
                                body: ReturnStatement[88,102]
                                  argument: MemberExpression[95,101]
                                    object: ThisExpression[95,99]
                                    property: Identifier[100,101] name="x"
                          properties[1]: Property[114,119] kind="init"
                            key: Identifier[114,115] name="x"
                            value: Literal[117,119] value=22 raw="22"
          body[1]: ExpressionStatement[135,166]
            expression: CallExpression[135,165]
              callee: MemberExpression[135,146]
                object: Identifier[135,142] name="console"
                property: Identifier[143,146] name="log"
              arguments: TaggedTemplateExpression[147,164]
                tag: MemberExpression[147,159]
                  object: CallExpression[147,157]
                    callee: MemberExpression[147,155]
                      object: Identifier[147,153] name="object"
                      property: Identifier[154,155] name="p"
                  property: Identifier[158,159] name="a"
                quasi: TemplateLiteral[159,164]
                  quasis: TemplateElement[160,163] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var object = {
      p: function () {
        return {
          a: function () {
            return this.x;
          },
          x: 22,
        };
      },
    };
    console.log(object.p().a`tag`);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var object={p:function(){return{a:function(){return this.x},x:22}}};console.log(object.p().a`tag`)})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:22}.a`tag`);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:22}.a`tag`);
```

## prints {"mode":"copy"}: code

```
(function () {
	var object = {
		p: function () {
			return {
				a: function () {
					return this.x;
				},
				x: 22
			};
		}
	};
	console.log(object.p().a`tag`);
})();

```
