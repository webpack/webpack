## tokenizes: tokens

```
comment[0,143|2,141|0,2]/* function[144,152] name[153,171] ([171,172] name[172,176] ,[176,177] name[178,184] )[184,185] {[186,187] name[189,196] .[196,197] name[197,200] ([200,201] name[201,207] ,[207,208] ([209,210] name[210,214] ==/!=/===/!==[215,218] null[219,223] ?[224,225] name[226,230] :[231,232] null[233,237] )[237,238] ([238,239] string[239,254|240,253]="typeof secret" )[254,255] )[255,256] ;[256,257] }[258,259] name[260,278] ([278,279] name[279,283] ,[283,284] num[285,286] )[286,287] ;[287,288] end=289
```

## parses: tree

```
Program[0,289] sourceType="script"
  body[0]: FunctionDeclaration[144,259]
    id: Identifier[153,171] name="evaluateIndirectly"
    params[0]: Identifier[172,176] name="eval"
    params[1]: Identifier[178,184] name="secret"
    body: BlockStatement[186,259]
      body: ExpressionStatement[189,257]
        expression: CallExpression[189,256]
          callee: MemberExpression[189,200]
            object: Identifier[189,196] name="console"
            property: Identifier[197,200] name="log"
          arguments[0]: Identifier[201,207] name="secret"
          arguments[1]: CallExpression[209,255]
            callee: ConditionalExpression[210,237]
              test: BinaryExpression[210,223] operator="!=="
                left: Identifier[210,214] name="eval"
                right: Literal[219,223] raw="null"
              consequent: Identifier[226,230] name="eval"
              alternate: Literal[233,237] raw="null"
            arguments: Literal[239,254] value="typeof secret" raw="\"typeof secret\""
  body[1]: ExpressionStatement[260,288]
    expression: CallExpression[260,287]
      callee: Identifier[260,278] name="evaluateIndirectly"
      arguments[0]: Identifier[279,283] name="eval"
      arguments[1]: Literal[285,286] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (6:28)
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
function evaluateIndirectly(eval,secret){console.log(secret,(0,eval)("typeof secret"))}evaluateIndirectly(eval,1);
```

## prints {"mode":"minify","sourceType":"script","compress":{}}: code

```
function evaluateIndirectly(e,l){console.log(l,(0,e)("typeof secret"))}evaluateIndirectly(eval,1);
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2},"mangle":false}: code

```
function evaluateIndirectly(eval,secret){console.log(secret,(0,eval)("typeof secret"))}evaluateIndirectly(eval,1);
```
