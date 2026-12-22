## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] ;[26,27] name[29,36] .[36,37] name[37,40] ([40,41] ([44,45] name[45,51] =[52,53] {[54,55] name[59,60] :[60,61] function[62,70] ([71,72] )[72,73] {[74,75] return[80,86] this[87,91] .[91,92] name[92,93] ;[93,94] }[98,99] ,[99,100] name[104,105] :[105,106] num[107,109] }[112,113] )[113,114] .[114,115] name[115,116] `[116,117] template[117,120] `[120,121] )[123,124] ;[124,125] }[126,127] )[127,128] ([128,129] )[129,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: ExpressionStatement[0,131]
    expression: CallExpression[0,130]
      callee: FunctionExpression[1,127]
        body: BlockStatement[13,127]
          body[0]: VariableDeclaration[16,27] kind="var"
            declarations: VariableDeclarator[20,26]
              id: Identifier[20,26] name="unused"
          body[1]: ExpressionStatement[29,125]
            expression: CallExpression[29,124]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: TaggedTemplateExpression[44,121]
                tag: MemberExpression[44,116]
                  object: AssignmentExpression[45,113] operator="="
                    left: Identifier[45,51] name="unused"
                    right: ObjectExpression[54,113]
                      properties[0]: Property[59,99] kind="init"
                        key: Identifier[59,60] name="a"
                        value: FunctionExpression[62,99]
                          body: BlockStatement[74,99]
                            body: ReturnStatement[80,94]
                              argument: MemberExpression[87,93]
                                object: ThisExpression[87,91]
                                property: Identifier[92,93] name="x"
                      properties[1]: Property[104,109] kind="init"
                        key: Identifier[104,105] name="x"
                        value: Literal[107,109] value=20 raw="20"
                  property: Identifier[115,116] name="a"
                quasi: TemplateLiteral[116,121]
                  quasis: TemplateElement[117,120] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var unused;
    console.log(
      (
        unused = {
          a: function () {
            return this.x;
          },
          x: 20,
        }
      ).a`tag`
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var unused;console.log((unused={a:function(){return this.x},x:20}).a`tag`)})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:20}.a`tag`);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log({a:function(){return this.x},x:20}.a`tag`);
```

## prints {"mode":"copy"}: code

```
(function () {
	var unused;
	console.log(
		(unused = {
			a: function () {
				return this.x;
			},
			x: 20
		}).a`tag`
	);
})();

```
