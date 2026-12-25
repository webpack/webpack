## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] var[31,34] name[35,41] ,[41,42] name[43,49] ;[49,50] ([53,54] name[54,60] =[61,62] {[63,64] name[68,69] :[69,70] function[71,79] ([80,81] )[81,82] {[83,84] name[89,95] =[96,97] this[98,102] ==/!=/===/!==[103,106] name[107,116] ?[117,118] string[119,128|120,127]="unbound" :[129,130] string[131,138|132,137]="bound" ;[138,139] }[143,144] }[147,148] )[148,149] .[149,150] name[150,151] `[151,152] template[152,155] `[155,156] ;[156,157] return[160,166] name[167,173] ;[173,174] }[176,177] )[177,178] ([178,179] )[179,180] )[181,182] ;[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body: ExpressionStatement[0,183]
    expression: CallExpression[0,182]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[14,180]
        callee: FunctionExpression[15,177]
          body: BlockStatement[27,177]
            body[0]: VariableDeclaration[31,50] kind="var"
              declarations[0]: VariableDeclarator[35,41]
                id: Identifier[35,41] name="unused"
              declarations[1]: VariableDeclarator[43,49]
                id: Identifier[43,49] name="result"
            body[1]: ExpressionStatement[53,157]
              expression: TaggedTemplateExpression[53,156]
                tag: MemberExpression[53,151]
                  object: AssignmentExpression[54,148] operator="="
                    left: Identifier[54,60] name="unused"
                    right: ObjectExpression[63,148]
                      properties: Property[68,144] kind="init"
                        key: Identifier[68,69] name="a"
                        value: FunctionExpression[71,144]
                          body: BlockStatement[83,144]
                            body: ExpressionStatement[89,139]
                              expression: AssignmentExpression[89,138] operator="="
                                left: Identifier[89,95] name="result"
                                right: ConditionalExpression[98,138]
                                  test: BinaryExpression[98,116] operator="==="
                                    left: ThisExpression[98,102]
                                    right: Identifier[107,116] name="undefined"
                                  consequent: Literal[119,128] value="unbound" raw="\"unbound\""
                                  alternate: Literal[131,138] value="bound" raw="\"bound\""
                  property: Identifier[150,151] name="a"
                quasi: TemplateLiteral[151,156]
                  quasis: TemplateElement[152,155] value={"raw":"tag","cooked":"tag"} tail
            body[2]: ReturnStatement[160,174]
              argument: Identifier[167,173] name="result"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var unused, result;
    (
      unused = {
        a: function () {
          result = this === undefined ? "unbound" : "bound";
        },
      }
    ).a`tag`;
    return result;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var unused,result;(unused={a:function(){result=this===undefined?"unbound":"bound"}}).a`tag`;return result}());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
console.log(function(){var result;return{a:function(){result=this===void 0?"unbound":"bound"}}.a`tag`,result}());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
console.log(function(){var n;return{a:function(){n=this===void 0?"unbound":"bound"}}.a`tag`,n}());
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log(function(){var result;return{a:function(){result=this===void 0?"unbound":"bound"}}.a`tag`,result}());
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
console.log(function(){var n;return{a:function(){n=this===void 0?"unbound":"bound"}}.a`tag`,n}());
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
console.log(function(){var result;return{a:function(){result=this===void 0?"unbound":"bound"}}.a`tag`,result}());
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 console.log( <- 1:0 console
1:12 function(){ <- 2:2
1:23 var  <- 3:2
1:27 result; <- 3:14 result
1:34 return <- 9:2
1:40 { <- 4:12
1:41 a: <- 5:3
1:43 function(){ <- 5:6
1:54 result= <- 6:4 result
1:61 this=== <- 6:13
1:68 void 0? <- 6:22
1:75 "unbound": <- 6:34
1:85 "bound"}}.a <- 6:46
1:96 `tag`, <- 8:6
1:102 result}()); <- 9:9 result
```

## prints {"mode":"copy"}: code

```
console.log(
	(function () {
		var unused, result;
		(unused = {
			a: function () {
				result = this === undefined ? "unbound" : "bound";
			}
		}).a`tag`;
		return result;
	})()
);

```
