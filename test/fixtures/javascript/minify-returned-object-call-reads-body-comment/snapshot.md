## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[11,12] :[12,13] function[14,22] ([23,24] )[24,25] {[26,27] comment[30,46|32,44|30,32]/* return[47,53] {[54,55] name[56,57] :[57,58] num[59,60] }[61,62] ;[62,63] }[65,66] }[67,68] ;[68,69] name[70,77] .[77,78] name[78,81] ([81,82] name[82,83] .[83,84] name[84,85] ([85,86] )[86,87] .[87,88] name[88,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="var"
    declarations: VariableDeclarator[4,68]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,68]
        properties: Property[11,66] kind="init"
          key: Identifier[11,12] name="p"
          value: FunctionExpression[14,66]
            body: BlockStatement[26,66]
              body: ReturnStatement[47,63]
                argument: ObjectExpression[54,62]
                  properties: Property[56,60] kind="init"
                    key: Identifier[56,57] name="a"
                    value: Literal[59,60] value=1 raw="1"
  body[1]: ExpressionStatement[70,91]
    expression: CallExpression[70,90]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: MemberExpression[82,89]
        object: CallExpression[82,87]
          callee: MemberExpression[82,85]
            object: Identifier[82,83] name="o"
            property: Identifier[84,85] name="p"
        property: Identifier[88,89] name="a"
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
console.log({p:function(){
/*! keep-body */return{a:1}}}.p().a);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
console.log({p:function(){
/*! keep-body */return{a:1}}}.p().a);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"copy"}: code

```
var o = {
	p: function () {
		/*! keep-body */ return { a: 1 };
	}
};
console.log(o.p().a);

```
