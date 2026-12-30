## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] ,[6,7] name[8,9] :[9,10] {[11,12] name[12,13] =[14,15] num[16,17] }[17,18] ,[18,19] ...[20,23] name[23,24] }[24,25] =[26,27] name[28,29] ;[29,30] ([31,32] {[32,33] name[33,34] ,[34,35] name[36,37] :[37,38] name[39,40] }[40,41] =[42,43] name[44,45] )[45,46] ;[46,47] [[48,49] ([49,50] name[50,51] )[51,52] ,[52,53] [[54,55] name[55,56] ][56,57] ,[57,58] ...[59,62] name[62,63] ][63,64] =[65,66] name[67,68] ;[68,69] function[70,78] name[79,80] ([80,81] {[81,82] string[83,86|84,85]="q" :[86,87] name[88,89] ,[89,90] [[91,92] name[92,93] ][93,94] :[94,95] name[96,97] =[98,99] num[100,101] }[102,103] ,[103,104] [[105,106] name[106,107] =[108,109] num[110,111] ][111,112] ,[112,113] ...[114,117] name[117,118] )[118,119] {[120,121] }[121,122] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,29]
      id: ObjectPattern[4,25]
        properties[0]: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
        properties[1]: Property[8,18] kind="init"
          key: Identifier[8,9] name="b"
          value: ObjectPattern[11,18]
            properties: Property[12,17] shorthand kind="init"
              key: Identifier[12,13] name="c"
              value: AssignmentPattern[12,17]
                left: Identifier[12,13] name="c"
                right: Literal[16,17] value=1 raw="1"
        properties[2]: RestElement[20,24]
          argument: Identifier[23,24] name="d"
      init: Identifier[28,29] name="e"
  body[1]: ExpressionStatement[31,47]
    expression: AssignmentExpression[32,45] operator="="
      left: ObjectPattern[32,41]
        properties[0]: Property[33,34] shorthand kind="init"
          key: Identifier[33,34] name="a"
          value: Identifier[33,34] name="a"
        properties[1]: Property[36,40] kind="init"
          key: Identifier[36,37] name="b"
          value: Identifier[39,40] name="c"
      right: Identifier[44,45] name="d"
  body[2]: ExpressionStatement[48,69]
    expression: AssignmentExpression[48,68] operator="="
      left: ArrayPattern[48,64]
        elements[0]: Identifier[50,51] name="a"
        elements[1]: ArrayPattern[54,57]
          elements: Identifier[55,56] name="b"
        elements[2]: RestElement[59,63]
          argument: Identifier[62,63] name="c"
      right: Identifier[67,68] name="d"
  body[3]: FunctionDeclaration[70,122]
    id: Identifier[79,80] name="f"
    params[0]: ObjectPattern[81,103]
      properties[0]: Property[83,89] kind="init"
        key: Literal[83,86] value="q" raw="'q'"
        value: Identifier[88,89] name="r"
      properties[1]: Property[91,101] computed kind="init"
        key: Identifier[92,93] name="s"
        value: AssignmentPattern[96,101]
          left: Identifier[96,97] name="t"
          right: Literal[100,101] value=1 raw="1"
    params[1]: ArrayPattern[105,112]
      elements: AssignmentPattern[106,111]
        left: Identifier[106,107] name="u"
        right: Literal[110,111] value=2 raw="2"
    params[2]: RestElement[114,118]
      argument: Identifier[117,118] name="v"
    body: BlockStatement[120,122]
```

## prints {"mode":"beautify"}: code

```
var { a, b: { c = 1 }, ...d } = e;
({ a, b: c } = d);
[a, [b], ...c] = d;
function f({ q: r, [s]: t = 1 }, [u = 2], ...v) {}
```

## prints {"mode":"minify"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d);[a,[b],...c]=d;function f({q:r,[s]:t=1},[u=2],...v){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d;function f({q:a,[s]:c=1},[b=2]){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d;function f({q:a,[s]:c=1},[b=2]){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d;function f({"q":r,[s]:t=1},[u=2]){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d
function f({q:a,[s]:c=1},[b=2]){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d;function f({q,[s]:a=1},[c=2]){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var{a,b:{c=1},...d}=e;({a,b:c}=d),[a,[b],...c]=d;function f({q,[s]:a=1},[c=2]){}
```

## prints {"mode":"copy"}: code

```
var {a, b: {c = 1}, ...d} = e; ({a, b: c} = d); [(a), [b], ...c] = d; function f({ 'q': r, [s]: t = 1 }, [u = 2], ...v) {}
```
