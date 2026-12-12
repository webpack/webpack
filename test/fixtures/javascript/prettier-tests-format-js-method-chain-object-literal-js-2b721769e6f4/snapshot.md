## tokenizes: tokens

```
name[0,2] ([2,3] string[3,9|4,8]="test" )[9,10] .[13,14] name[14,18] ([18,19] name[19,31] ([31,32] )[32,33] )[33,34] .[37,38] name[38,47] ([47,48] {[48,49] name[54,59] ([59,60] name[60,63] )[63,64] {[65,66] name[73,79] =[80,81] name[82,85] ;[85,86] }[91,92] }[95,96] )[96,97] ;[97,98] name[100,102] ([102,103] string[103,109|104,108]="test" )[109,110] .[113,114] name[114,118] ([118,119] name[119,131] ([131,132] )[132,133] )[133,134] .[137,138] name[138,147] ([147,148] {[148,149] name[154,157] name[158,161] ([161,162] )[162,163] {[164,165] name[172,175] ([175,176] )[176,177] ;[177,178] }[183,184] }[187,188] )[188,189] ;[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: ExpressionStatement[0,98]
    expression: CallExpression[0,97]
      callee: MemberExpression[0,47]
        object: CallExpression[0,34]
          callee: MemberExpression[0,18]
            object: CallExpression[0,10]
              callee: Identifier[0,2] name="of"
              arguments: Literal[3,9] value="test" raw="\"test\""
            property: Identifier[14,18] name="pipe"
          arguments: CallExpression[19,33]
            callee: Identifier[19,31] name="throwIfEmpty"
        property: Identifier[38,47] name="subscribe"
      arguments: ObjectExpression[48,96]
        properties: Property[54,92] method kind="init"
          key: Identifier[54,59] name="error"
          value: FunctionExpression[59,92]
            params: Identifier[60,63] name="err"
            body: BlockStatement[65,92]
              body: ExpressionStatement[73,86]
                expression: AssignmentExpression[73,85] operator="="
                  left: Identifier[73,79] name="thrown"
                  right: Identifier[82,85] name="err"
  body[1]: ExpressionStatement[100,190]
    expression: CallExpression[100,189]
      callee: MemberExpression[100,147]
        object: CallExpression[100,134]
          callee: MemberExpression[100,118]
            object: CallExpression[100,110]
              callee: Identifier[100,102] name="of"
              arguments: Literal[103,109] value="test" raw="\"test\""
            property: Identifier[114,118] name="pipe"
          arguments: CallExpression[119,133]
            callee: Identifier[119,131] name="throwIfEmpty"
        property: Identifier[138,147] name="subscribe"
      arguments: ObjectExpression[148,188]
        properties: Property[154,184] kind="get"
          key: Identifier[158,161] name="foo"
          value: FunctionExpression[161,184]
            body: BlockStatement[164,184]
              body: ExpressionStatement[172,178]
                expression: CallExpression[172,177]
                  callee: Identifier[172,175] name="bar"
```

## prints {"mode":"beautify"}: code

```
of("test").pipe(throwIfEmpty()).subscribe(
  {
    error(err) {
      thrown = err;
    }
  }
);
of("test").pipe(throwIfEmpty()).subscribe(
  {
    get foo() {
      bar();
    }
  }
);
```

## prints {"mode":"minify"}: code

```
of("test").pipe(throwIfEmpty()).subscribe({error(err){thrown=err}});of("test").pipe(throwIfEmpty()).subscribe({get foo(){bar()}});
```

## prints {"mode":"copy"}: code

```
of("test")
  .pipe(throwIfEmpty())
  .subscribe({
    error(err) {
      thrown = err;
    }
  });

of("test")
  .pipe(throwIfEmpty())
  .subscribe({
    get foo() {
      bar();
    }
  });

```
