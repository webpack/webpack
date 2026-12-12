## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] string[6,18|7,17]="use strict" ;[18,19] name[19,20] ([20,21] )[21,22] }[22,23] )[23,24] ([24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: CallExpression[0,26]
      callee: ArrowFunctionExpression[1,23]
        body: BlockStatement[5,23]
          body[0]: ExpressionStatement[6,19] directive="use strict"
            expression: Literal[6,18] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[19,22]
            expression: CallExpression[19,22]
              callee: Identifier[19,20] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    "use strict";
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{"use strict";g()})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
(()=>{"use strict";g()})();
```

## prints {"mode":"copy"}: code

```
(()=>{"use strict";g()})()
```
