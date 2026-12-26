## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] name[30,40] .[40,41] name[41,48] =[49,50] true[51,55] ;[55,56] }[57,58] )[58,59] ([59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[14,62]
    expression: CallExpression[14,61]
      callee: FunctionExpression[15,58]
        body: BlockStatement[27,58]
          body: ExpressionStatement[30,56]
            expression: AssignmentExpression[30,55] operator="="
              left: MemberExpression[30,48]
                object: Identifier[30,40] name="globalThis"
                property: Identifier[41,48] name="reached"
              right: Literal[51,55] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    globalThis.reached = true;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){globalThis.reached=true})();
```

## prints {"mode":"copy"}: code

```
/*#__PURE__*/ (function () {
	globalThis.reached = true;
})();

```
