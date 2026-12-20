## tokenizes: tokens

```
comment[0,6|2,4|0,2]/* function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] return[20,26] comment[27,32|29,30|27,29]/* num[33,38]=null +/-[38,39] ([39,40] name[40,41] ,[41,42] name[42,43] )[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[7,45]
    id: Identifier[16,17] name="f"
    body: BlockStatement[19,45]
      body: ReturnStatement[20,44]
        argument: BinaryExpression[33,44] operator="+"
          left: Literal[33,38] value=null raw="1e999"
          right: SequenceExpression[40,43]
            expressions[0]: Identifier[40,41] name="a"
            expressions[1]: Identifier[42,43] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return 1 / 0 + (a, b);
}
```

## prints {"mode":"minify"}: code

```
function f(){return 1/0+(a,b)}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
/*!a*/
function f(){return 1/0+(a,b)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
/*!a*/
function f(){/*x*/return 1/0+(a,b)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
/*!a*/
function f(){/*x*/return 1/0+(a,b)}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
/*!a*/
function f(){/*x*/return 1/0+(a,b)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
/*!a*/
function f(){return 1/0+(a,b)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
/*!a*/
function f(){return 1/0+(a,b)}
```

## prints {"mode":"copy"}: code

```
/*!a*/
function f(){return /*x*/ 1e999+(a,b)}
```
