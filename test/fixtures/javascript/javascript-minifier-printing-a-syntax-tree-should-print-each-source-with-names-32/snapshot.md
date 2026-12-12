## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* var[20,23] name[24,25] =[26,27] num[28,29] ;[29,30] comment[31,42|33,42|31,33]// comment[43,54|45,52|43,45]/* function[55,63] name[64,65] ([65,66] comment[66,73|68,71|66,68]/* name[74,75] comment[76,83|78,81|76,78]/* )[83,84] {[85,86] return[87,93] comment[94,101|96,99|94,96]/* ([102,103] name[105,106] )[106,107] }[108,109] comment[110,119|112,117|110,112]/* end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: VariableDeclaration[20,30] kind="var"
    declarations: VariableDeclarator[24,29]
      id: Identifier[24,25] name="a"
      init: Literal[28,29] value=1 raw="1"
  body[1]: FunctionDeclaration[55,109]
    id: Identifier[64,65] name="f"
    params: Identifier[74,75] name="a"
    body: BlockStatement[85,109]
      body: ReturnStatement[87,107]
        argument: Identifier[105,106] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
function f(a) {
  return a;
}
```

## prints {"mode":"minify"}: code

```
var a=1;function f(a){return a}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
/** @license abc */var a=1;
/*! keep */function f(a){return a}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
/** @license abc */var a=1;// trailing
/*! keep */function f(/* p */a/* q */){/* r */return a}/* end */
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
/** @license abc */var a=1;// trailing
/*! keep */function f(/* p */a/* q */){/* r */return a}/* end */
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
/** @license abc */var a=1;// trailing
/*! keep */function f(/* p */a/* q */){/* r */return a}/* end */
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var a=1;
/*! keep */function f(a){return a}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var a=1;
/*! keep */function f(a){return a}
```

## prints {"mode":"copy"}: code

```
/** @license abc */ var a = 1; // trailing
/*! keep */ function f(/* p */ a /* q */) { return /* r */ (
 a) } /* end */
```
