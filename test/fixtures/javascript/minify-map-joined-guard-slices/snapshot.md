## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] for[14,17] ([17,18] ;[18,19] ;[19,20] )[20,21] {[21,22] name[22,23] =[23,24] name[24,25] .[25,26] name[26,27] ;[27,28] if[28,30] ([30,31] name[31,32] =[32,33] name[33,34] .[34,35] name[35,36] )[36,37] throw[37,42] name[43,44] }[44,45] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,46]
      body: ForStatement[14,45]
        body: BlockStatement[21,45]
          body[0]: ExpressionStatement[22,28]
            expression: AssignmentExpression[22,27] operator="="
              left: Identifier[22,23] name="a"
              right: MemberExpression[24,27]
                object: Identifier[24,25] name="o"
                property: Identifier[26,27] name="x"
          body[1]: IfStatement[28,44]
            test: AssignmentExpression[31,36] operator="="
              left: Identifier[31,32] name="b"
              right: MemberExpression[33,36]
                object: Identifier[33,34] name="o"
                property: Identifier[35,36] name="y"
            consequent: ThrowStatement[37,44]
              argument: Identifier[43,44] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  for (;;) {
    a = o.x;
    if (b = o.y) throw a;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(o){for(;;){a=o.x;if(b=o.y)throw a}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o){for(;;)if(a=o.x,b=o.y)throw a}
```

## prints {"mode":"copy"}: code

```
function f(o){for(;;){a=o.x;if(b=o.y)throw a}}

```
