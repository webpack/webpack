## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] ([13,14] name[19,93] ,[93,94] ...[99,102] name[102,106] )[109,110] {[111,112] }[112,113] }[114,115] function[117,125] name[126,127] ([127,128] name[131,205] ,[205,206] ...[209,212] name[212,216] )[217,218] {[219,220] }[220,221] class[223,228] name[229,230] {[231,232] name[233,234] ([234,235] ...[235,238] name[238,312] )[312,313] {[314,315] }[315,316] ;[316,317] }[318,319] [[321,322] name[322,401] ,[401,402] ,[402,403] ][403,404] ;[404,405] [[407,408] name[408,484] ,[484,485] ...[486,489] name[489,490] ][490,491] =[492,493] [[494,495] ][495,496] ;[496,497] var[498,501] {[502,503] name[503,579] ,[579,580] ...[581,584] name[584,585] }[585,586] =[587,588] {[589,590] }[590,591] ;[591,592] end=594
```

## parses: tree

```
Program[0,594] sourceType="module"
  body[0]: ClassDeclaration[0,115]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,115]
      body: MethodDefinition[12,113] kind="method"
        key: Identifier[12,13] name="f"
        value: FunctionExpression[13,113]
          params[0]: Identifier[19,93] name="superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong"
          params[1]: RestElement[99,106]
            argument: Identifier[102,106] name="args"
          body: BlockStatement[111,113]
  body[1]: FunctionDeclaration[117,221]
    id: Identifier[126,127] name="f"
    params[0]: Identifier[131,205] name="superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong"
    params[1]: RestElement[209,216]
      argument: Identifier[212,216] name="args"
    body: BlockStatement[219,221]
  body[2]: ClassDeclaration[223,319]
    id: Identifier[229,230] name="D"
    body: ClassBody[231,319]
      body: MethodDefinition[233,316] kind="method"
        key: Identifier[233,234] name="f"
        value: FunctionExpression[234,316]
          params: RestElement[235,312]
            argument: Identifier[238,312] name="superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong"
          body: BlockStatement[314,316]
  body[3]: ExpressionStatement[321,405]
    expression: ArrayExpression[321,404]
      elements[0]: Identifier[322,401] name="superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong"
      elements[1]: null
  body[4]: ExpressionStatement[407,497]
    expression: AssignmentExpression[407,496] operator="="
      left: ArrayPattern[407,491]
        elements[0]: Identifier[408,484] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
        elements[1]: RestElement[486,490]
          argument: Identifier[489,490] name="a"
      right: ArrayExpression[494,496]
  body[5]: VariableDeclaration[498,592] kind="var"
    declarations: VariableDeclarator[502,591]
      id: ObjectPattern[502,586]
        properties[0]: Property[503,579] shorthand kind="init"
          key: Identifier[503,579] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
          value: Identifier[503,579] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
        properties[1]: RestElement[581,585]
          argument: Identifier[584,585] name="a"
      init: ObjectExpression[589,591]
```

## prints {"mode":"beautify"}: code

```
class C {
  f(
    superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,
    ...args
  ) {}
}
function f(
  superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,
  ...args
) {}
class D {
  f(
    ...superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong
  ) {}
}
[
  superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,
  ,
];
[
  veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong,
  ...a
] =
  [];
var {
  veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong,
  ...a
} =
  {};
```

## prints {"mode":"minify"}: code

```
class C{f(superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,...args){}}function f(superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,...args){}class D{f(...superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong){}}[superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,,];[veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong,...a]=[];var{veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong,...a}={};
```

## prints {"mode":"copy"}: code

```
class C {
  f(
    superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,
    ...args
  ) {}
}

function f(
  superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,
  ...args
) {}

class D { f(...superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong) {}; }

[superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong,,];

[veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong, ...a] = [];
var {veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong, ...a} = {};


```
