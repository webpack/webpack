## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] name[8,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] ([16,17] name[17,18] =[19,20] num[21,22] )[22,23] :[23,24] name[25,26] =>[27,29] {[30,31] string[32,44|33,43]="use strict" ;[44,45] }[46,47] :[48,49] name[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[0,52]
    expression: ConditionalExpression[0,51]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,47]
        test: Identifier[4,5] name="b"
        consequent: BinaryExpression[8,23] operator=">"
          left: BinaryExpression[8,15] operator="<"
            left: Identifier[8,13] name="async"
            right: Identifier[14,15] name="T"
          right: AssignmentExpression[17,22] operator="="
            left: Identifier[17,18] name="x"
            right: Literal[21,22] value=1 raw="1"
        alternate: ArrowFunctionExpression[25,47]
          params: Identifier[25,26] name="U"
          body: BlockStatement[30,47]
            body: ExpressionStatement[32,45] directive="use strict"
              expression: Literal[32,44] value="use strict" raw="\"use strict\""
      alternate: Identifier[50,51] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? async < T > (x = 1) : (U) => {
  "use strict";
} : e;
```

## prints {"mode":"minify"}: code

```
a?b?async<T>(x=1):U=>{"use strict"}:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? async<T>(x = 1): U => { "use strict"; } : e;

```
