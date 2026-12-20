## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] if[9,11] ([12,13] name[13,14] )[14,15] {[16,17] name[18,19] ([19,20] )[20,21] }[22,23] else[24,28] {[29,30] if[31,33] ([34,35] name[35,36] )[36,37] {[38,39] name[40,41] ([41,42] )[42,43] }[44,45] }[46,47] }[48,49] else[50,54] {[55,56] name[57,58] ([58,59] )[59,60] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: IfStatement[0,62]
    test: Identifier[4,5] name="s"
    consequent: BlockStatement[7,49]
      body: IfStatement[9,47]
        test: Identifier[13,14] name="a"
        consequent: BlockStatement[16,23]
          body: ExpressionStatement[18,21]
            expression: CallExpression[18,21]
              callee: Identifier[18,19] name="f"
        alternate: BlockStatement[29,47]
          body: IfStatement[31,45]
            test: Identifier[35,36] name="b"
            consequent: BlockStatement[38,45]
              body: ExpressionStatement[40,43]
                expression: CallExpression[40,43]
                  callee: Identifier[40,41] name="g"
    alternate: BlockStatement[55,62]
      body: ExpressionStatement[57,60]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="h"
```

## prints {"mode":"beautify"}: code

```
if (s) {
  if (a) {
    f();
  } else {
    if (b) {
      g();
    }
  }
} else {
  h();
}
```

## prints {"mode":"minify"}: code

```
if(s){if(a){f()}else{if(b){g()}}}else{h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
s?a?f():b&&g():h();
```

## prints {"mode":"copy"}: code

```
if (s) { if (a) { f() } else { if (b) { g() } } } else { h() }
```
