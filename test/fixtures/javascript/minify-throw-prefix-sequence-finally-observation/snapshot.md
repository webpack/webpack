## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] throw[25,30] name[31,36] ([36,37] )[37,38] }[38,39] finally[39,46] {[46,47] name[47,51] ([51,52] )[52,53] }[53,54] }[54,55] name[55,58] .[58,59] name[59,60] =[60,61] name[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body: TryStatement[13,54]
        block: BlockStatement[16,39]
          body[0]: ExpressionStatement[17,21]
            expression: CallExpression[17,20]
              callee: Identifier[17,18] name="a"
          body[1]: ExpressionStatement[21,25]
            expression: CallExpression[21,24]
              callee: Identifier[21,22] name="b"
          body[2]: ThrowStatement[25,38]
            argument: CallExpression[31,38]
              callee: Identifier[31,36] name="value"
        finalizer: BlockStatement[46,54]
          body: ExpressionStatement[47,53]
            expression: CallExpression[47,53]
              callee: Identifier[47,51] name="done"
  body[1]: ExpressionStatement[55,63]
    expression: AssignmentExpression[55,62] operator="="
      left: MemberExpression[55,60]
        object: Identifier[55,58] name="out"
        property: Identifier[59,60] name="f"
      right: Identifier[61,62] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    a();
    b();
    throw value();
  } finally {
    done();
  }
}
out.f = f;
```

## prints {"mode":"minify"}: code

```
function f(){try{a();b();throw value()}finally{done()}}out.f=f;
```

## prints {"mode":"minify","mangle":false}: code

```
function f(){try{throw a(),b(),value()}finally{done()}}out.f=f;
```

## prints {"mode":"copy"}: code

```
function f(){try{a();b();throw value()}finally{done()}}out.f=f;

```
