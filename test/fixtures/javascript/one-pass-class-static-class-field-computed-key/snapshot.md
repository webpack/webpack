## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] ([15,16] class[16,21] {[22,23] name[25,31] [[32,33] name[33,38] ++/--[38,40] ][40,41] =[42,43] class[44,49] {[50,51] }[51,52] ;[52,53] }[54,55] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] name[70,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: ExpressionStatement[15,57]
    expression: ClassExpression[16,55]
      body: ClassBody[22,55]
        body: PropertyDefinition[25,53] computed static
          key: UpdateExpression[33,40] operator="++"
            argument: Identifier[33,38] name="count"
          value: ClassExpression[44,52]
            body: ClassBody[50,52]
  body[2]: ExpressionStatement[58,77]
    expression: CallExpression[58,76]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: Identifier[70,75] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
(
  class {
    static [count++]=class {};
  }
);
console.log(count);
```

## prints {"mode":"minify"}: code

```
var count=0;(class{static[count++]=class{}});console.log(count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;(class{static[count++]=class{}});console.log(count);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var count=0;(class{static[count++]=class{}});console.log(count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
(class {
	static [count++] = class {};
});
console.log(count);

```
