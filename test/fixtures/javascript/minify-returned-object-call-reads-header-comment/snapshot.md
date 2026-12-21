## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[11,12] :[12,13] comment[14,32|16,30|14,16]/* function[33,41] ([42,43] )[43,44] {[45,46] return[49,55] {[56,57] name[58,59] :[59,60] num[61,62] }[63,64] ;[64,65] }[67,68] }[69,70] ;[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,85] .[85,86] name[86,87] ([87,88] )[88,89] .[89,90] name[90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="var"
    declarations: VariableDeclarator[4,70]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,70]
        properties: Property[11,68] kind="init"
          key: Identifier[11,12] name="p"
          value: FunctionExpression[33,68]
            body: BlockStatement[45,68]
              body: ReturnStatement[49,65]
                argument: ObjectExpression[56,64]
                  properties: Property[58,62] kind="init"
                    key: Identifier[58,59] name="a"
                    value: Literal[61,62] value=1 raw="1"
  body[1]: ExpressionStatement[72,93]
    expression: CallExpression[72,92]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments: MemberExpression[84,91]
        object: CallExpression[84,89]
          callee: MemberExpression[84,87]
            object: Identifier[84,85] name="o"
            property: Identifier[86,87] name="p"
        property: Identifier[90,91] name="a"
```

## prints {"mode":"beautify"}: code

```
var o = {
  p: function () {
    return { a: 1 };
  },
};
console.log(o.p().a);
```

## prints {"mode":"minify"}: code

```
var o={p:function(){return{a:1}}};console.log(o.p().a);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
console.log({p:/*! keep-header */function(){return{a:1}}}.p().a);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
console.log({p:/*! keep-header */function(){return{a:1}}}.p().a);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"copy"}: code

```
var o = {
	p: /*! keep-header */ function () {
		return { a: 1 };
	}
};
console.log(o.p().a);

```
