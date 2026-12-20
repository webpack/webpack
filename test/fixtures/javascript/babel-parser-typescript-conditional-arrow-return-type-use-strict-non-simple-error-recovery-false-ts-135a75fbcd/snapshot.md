## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] ([8,9] name[9,10] =[11,12] num[13,14] )[14,15] :[16,17] name[18,19] =>[20,22] {[23,24] string[25,37|26,36]="use strict" ;[37,38] }[39,40] :[41,42] name[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: ConditionalExpression[0,44]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,40]
        test: Identifier[4,5] name="b"
        consequent: AssignmentExpression[9,14] operator="="
          left: Identifier[9,10] name="x"
          right: Literal[13,14] value=1 raw="1"
        alternate: ArrowFunctionExpression[18,40]
          params: Identifier[18,19] name="c"
          body: BlockStatement[23,40]
            body: ExpressionStatement[25,38] directive="use strict"
              expression: Literal[25,37] value="use strict" raw="\"use strict\""
      alternate: Identifier[43,44] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? x = 1 : (c) => {
  "use strict";
} : e;
```

## prints {"mode":"minify"}: code

```
a?b?x=1:c=>{"use strict"}:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? (x = 1) : c => { "use strict"; } : e;

```
