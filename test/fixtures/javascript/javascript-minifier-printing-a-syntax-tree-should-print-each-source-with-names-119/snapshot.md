## tokenizes: tokens

```
string[0,9|1,8]="use asm" ;[9,10] name[11,12] =[13,14] ([15,16] )[16,17] =>[18,20] num[21,25]=1.5 ;[25,26] class[27,32] name[33,34] {[35,36] name[37,38] =[39,40] num[41,45]=1.5 ;[45,46] name[47,53] {[54,55] name[56,57] =[58,59] num[60,64]=1.5 }[65,66] }[67,68] name[69,70] =[71,72] function[73,81] ([82,83] )[83,84] {[85,86] return[87,93] num[94,98]=1.5 }[99,100] ;[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: ExpressionStatement[0,10] directive="use asm"
    expression: Literal[0,9] value="use asm" raw="'use asm'"
  body[1]: ExpressionStatement[11,26]
    expression: AssignmentExpression[11,25] operator="="
      left: Identifier[11,12] name="f"
      right: ArrowFunctionExpression[15,25] expression
        body: Literal[21,25] value=1.5 raw="1.50"
  body[2]: ClassDeclaration[27,68]
    id: Identifier[33,34] name="A"
    body: ClassBody[35,68]
      body[0]: PropertyDefinition[37,46]
        key: Identifier[37,38] name="x"
        value: Literal[41,45] value=1.5 raw="1.50"
      body[1]: StaticBlock[47,66]
        body: ExpressionStatement[56,64]
          expression: AssignmentExpression[56,64] operator="="
            left: Identifier[56,57] name="y"
            right: Literal[60,64] value=1.5 raw="1.50"
  body[3]: ExpressionStatement[69,101]
    expression: AssignmentExpression[69,100] operator="="
      left: Identifier[69,70] name="g"
      right: FunctionExpression[73,100]
        body: BlockStatement[85,100]
          body: ReturnStatement[87,98]
            argument: Literal[94,98] value=1.5 raw="1.50"
```

## prints {"mode":"beautify"}: code

```
"use asm";
f = () => 1.50;
class A {
  x=1.50;
  static {
    y = 1.50;
  }
}
g =
  function() {
    return 1.50;
  };
```

## prints {"mode":"minify"}: code

```
"use asm";f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
'use asm';f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
"use asm"
f=()=>1.50
class A{x=1.50
static{y=1.50}}g=function(){return 1.50}

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
"use asm";f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
"use asm";f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
"use asm";f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
"use asm";f=()=>1.50;class A{x=1.50;static{y=1.50}}g=function(){return 1.50};
```

## prints {"mode":"copy"}: code

```
'use asm'; f = () => 1.50; class A { x = 1.50; static { y = 1.50 } } g = function () { return 1.50 };
```
