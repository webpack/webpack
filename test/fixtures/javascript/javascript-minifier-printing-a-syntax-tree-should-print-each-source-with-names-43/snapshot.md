## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] return[20,26] comment[27,35|29,33|27,29]/* ([36,37] name[37,42] comment[43,51|45,49|43,45]/* name[52,53] )[53,54] .[54,55] name[55,56] }[57,58] function[59,67] *[67,68] name[69,70] ([70,71] )[71,72] {[72,73] name[74,79] comment[80,88|82,86|80,82]/* name[89,90] ?[91,92] name[93,94] :[95,96] name[97,98] ;[98,99] throw[100,105] comment[106,114|108,112|106,108]/* name[115,116] ++/--[116,118] +/-[119,120] name[121,122] }[123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: FunctionDeclaration[0,58] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,58]
      body: ReturnStatement[20,56]
        argument: MemberExpression[36,56]
          object: AwaitExpression[37,53]
            argument: Identifier[52,53] name="x"
          property: Identifier[55,56] name="y"
  body[1]: FunctionDeclaration[59,124] generator
    id: Identifier[69,70] name="g"
    body: BlockStatement[72,124]
      body[0]: ExpressionStatement[74,99]
        expression: YieldExpression[74,98]
          argument: ConditionalExpression[89,98]
            test: Identifier[89,90] name="a"
            consequent: Identifier[93,94] name="b"
            alternate: Identifier[97,98] name="c"
      body[1]: ThrowStatement[100,122]
        argument: BinaryExpression[115,122] operator="+"
          left: UpdateExpression[115,118] operator="++"
            argument: Identifier[115,116] name="a"
          right: Identifier[121,122] name="b"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  return (await x).y;
}
function* g() {
  yield a ? b : c;
  throw a++ + b;
}
```

## prints {"mode":"minify"}: code

```
async function f(){return(await x).y}function*g(){yield a?b:c;throw a+++b}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
async function f(){/*! a */ /*! b */return(await x).y}function*g(){/*! c */yield a?b:c;/*! d */throw a+++b}
```

## prints {"mode":"copy"}: code

```
async function f(){ return /*! a */ (await /*! b */ x).y } function* g(){ yield /*! c */ a ? b : c; throw /*! d */ a++ + b }
```
