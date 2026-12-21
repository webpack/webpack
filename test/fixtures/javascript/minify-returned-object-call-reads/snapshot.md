## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,25] =[26,27] {[28,29] name[32,33] :[33,34] function[35,43] ([44,45] )[45,46] {[47,48] return[52,58] {[59,60] name[61,62] :[62,63] num[64,67] }[68,69] ;[69,70] }[73,74] }[76,77] ;[77,78] return[80,86] name[87,88] .[88,89] name[89,90] ([90,91] )[91,92] .[92,93] name[93,94] ;[94,95] }[96,97] name[98,105] .[105,106] name[106,109] ([109,110] name[110,115] ([115,116] )[116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: FunctionDeclaration[0,97]
    id: Identifier[9,14] name="moved"
    body: BlockStatement[17,97]
      body[0]: VariableDeclaration[20,78] kind="var"
        declarations: VariableDeclarator[24,77]
          id: Identifier[24,25] name="o"
          init: ObjectExpression[28,77]
            properties: Property[32,74] kind="init"
              key: Identifier[32,33] name="p"
              value: FunctionExpression[35,74]
                body: BlockStatement[47,74]
                  body: ReturnStatement[52,70]
                    argument: ObjectExpression[59,69]
                      properties: Property[61,67] kind="init"
                        key: Identifier[61,62] name="a"
                        value: Literal[64,67] value=108 raw="108"
      body[1]: ReturnStatement[80,95]
        argument: MemberExpression[87,94]
          object: CallExpression[87,92]
            callee: MemberExpression[87,90]
              object: Identifier[87,88] name="o"
              property: Identifier[89,90] name="p"
          property: Identifier[93,94] name="a"
  body[1]: ExpressionStatement[98,119]
    expression: CallExpression[98,118]
      callee: MemberExpression[98,109]
        object: Identifier[98,105] name="console"
        property: Identifier[106,109] name="log"
      arguments: CallExpression[110,117]
        callee: Identifier[110,115] name="moved"
```

## prints {"mode":"beautify"}: code

```
function moved() {
  var o = {
    p: function () {
      return { a: 108 };
    },
  };
  return o.p().a;
}
console.log(moved());
```

## prints {"mode":"minify"}: code

```
function moved(){var o={p:function(){return{a:108}}};return o.p().a}console.log(moved());
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(108);
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":true}: code

```
console.log(108);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(108);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{"toplevel":true},"mangle":true}: code

```
console.log(108);
```

## prints {"mode":"copy"}: code

```
function moved() {
	var o = {
		p: function () {
			return { a: 108 };
		}
	};
	return o.p().a;
}
console.log(moved());

```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function moved(){return{p:function(){return{a:108}}}.p().a}console.log(moved());
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true}: code

```
function o(){var o={p:function(){return{a:108}}};return o.p().a}console.log(o());
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true,"inline":false},"mangle":true}: code

```
function o(){return{p:function(){return{a:108}}}.p().a}console.log(o());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false}: code

```
console.log(108);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false}: code

```
console.log(108);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"map":true}: code

```
console.log(108);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"map":true}: map

```
1:0 console.log( <- 9:0 console
1:12 108); <- 9:12 moved
```
