## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* var[24,27] name[28,29] =[30,31] {[32,33] name[35,36] :[36,37] function[38,46] ([47,48] )[48,49] {[50,51] return[54,60] {[61,62] name[63,64] :[64,65] num[66,67] }[68,69] ;[69,70] }[72,73] }[74,75] ;[75,76] name[77,84] .[84,85] name[85,88] ([88,89] name[89,90] .[90,91] name[91,92] ([92,93] )[93,94] .[94,95] name[95,96] )[96,97] ;[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: VariableDeclaration[24,76] kind="var"
    declarations: VariableDeclarator[28,75]
      id: Identifier[28,29] name="o"
      init: ObjectExpression[32,75]
        properties: Property[35,73] kind="init"
          key: Identifier[35,36] name="p"
          value: FunctionExpression[38,73]
            body: BlockStatement[50,73]
              body: ReturnStatement[54,70]
                argument: ObjectExpression[61,69]
                  properties: Property[63,67] kind="init"
                    key: Identifier[63,64] name="a"
                    value: Literal[66,67] value=1 raw="1"
  body[1]: ExpressionStatement[77,98]
    expression: CallExpression[77,97]
      callee: MemberExpression[77,88]
        object: Identifier[77,84] name="console"
        property: Identifier[85,88] name="log"
      arguments: MemberExpression[89,96]
        object: CallExpression[89,94]
          callee: MemberExpression[89,92]
            object: Identifier[89,90] name="o"
            property: Identifier[91,92] name="p"
        property: Identifier[95,96] name="a"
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
/*! keep-declaration */console.log({a:1}.a);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
/*! keep-declaration */console.log({a:1}.a);
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(1);
```

## prints {"mode":"copy"}: code

```
/*! keep-declaration */ var o = {
	p: function () {
		return { a: 1 };
	}
};
console.log(o.p().a);

```
