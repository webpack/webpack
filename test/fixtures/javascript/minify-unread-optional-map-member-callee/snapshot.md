## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[19,22] name[23,32] ;[32,33] return[36,42] ([43,44] name[44,53] =[54,55] name[56,57] .[57,58] name[58,59] )[59,60] ==/!=/===/!==[61,63] null[64,68] ?[73,74] void[75,79] num[80,81] :[86,87] name[88,97] ([97,98] name[98,106] ([106,107] )[107,108] )[108,109] ;[109,110] }[111,112] name[113,116] ([116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: FunctionDeclaration[0,112]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,112]
      body[0]: VariableDeclaration[19,33] kind="let"
        declarations: VariableDeclarator[23,32]
          id: Identifier[23,32] name="temporary"
      body[1]: ReturnStatement[36,110]
        argument: ConditionalExpression[43,109]
          test: BinaryExpression[43,68] operator="=="
            left: AssignmentExpression[44,59] operator="="
              left: Identifier[44,53] name="temporary"
              right: MemberExpression[56,59]
                object: Identifier[56,57] name="o"
                property: Identifier[58,59] name="f"
            right: Literal[64,68] raw="null"
          consequent: UnaryExpression[75,81] prefix operator="void"
            argument: Literal[80,81] value=0 raw="0"
          alternate: CallExpression[88,109]
            callee: Identifier[88,97] name="temporary"
            arguments: CallExpression[98,108]
              callee: Identifier[98,106] name="argument"
  body[1]: ExpressionStatement[113,119]
    expression: CallExpression[113,118]
      callee: Identifier[113,116] name="foo"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  let temporary;
  return (temporary = o.f) == null ? void 0 : temporary(argument());
}
foo();
```

## prints {"mode":"minify"}: code

```
function foo(){let temporary;return(temporary=o.f)==null?void 0:temporary(argument())}foo();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function foo(){return(0,o.f)?.(argument())}foo();
```

## prints {"mode":"copy"}: code

```
function foo() {
  let temporary;
  return (temporary = o.f) == null
    ? void 0
    : temporary(argument());
}
foo();

```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: code

```
function foo(){return(0,o.f)?.(argument())}foo();
```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 foo(){ <- 1:9 foo
1:15 return <- 3:2
1:21 (0, <- 3:9
1:24 o.f)?. <- 3:22 o
1:30 ( <- 5:6
1:31 argument())} <- 5:16 argument
1:43 foo(); <- 7:0 foo
```
