## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] new[12,15] ([16,17] name[17,20] ([20,21] string[21,27|22,26]="pick" )[27,28] ,[28,29] function[29,37] name[38,39] ([39,40] )[40,41] {[41,42] this[42,46] .[46,47] name[47,48] =[48,49] num[49,50] }[50,51] )[51,52] ([52,53] )[53,54] .[54,55] name[55,56] )[56,57] ;[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: CallExpression[0,57]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[12,56]
        object: NewExpression[12,54]
          callee: SequenceExpression[17,51]
            expressions[0]: CallExpression[17,28]
              callee: Identifier[17,20] name="log"
              arguments: Literal[21,27] value="pick" raw="\"pick\""
            expressions[1]: FunctionExpression[29,51]
              id: Identifier[38,39] name="C"
              body: BlockStatement[41,51]
                body: ExpressionStatement[42,50]
                  expression: AssignmentExpression[42,50] operator="="
                    left: MemberExpression[42,48]
                      object: ThisExpression[42,46]
                      property: Identifier[47,48] name="x"
                    right: Literal[49,50] value=2 raw="2"
        property: Identifier[55,56] name="x"
```

## prints {"mode":"beautify"}: code

```
console.log(
  (
    new (
      log("pick"),
      function C() {
        this.x = 2;
      }
    )()
  ).x
);
```

## prints {"mode":"minify"}: code

```
console.log((new(log("pick"),function C(){this.x=2})).x);
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
console.log((new(log(`pick`),function(){this.x=2})).x);
```

## prints {"mode":"copy"}: code

```
console.log(new (log("pick"),function C(){this.x=2})().x);

```
