## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] if[6,8] :[8,9] num[10,11] ,[11,12] class[13,18] :[18,19] num[20,21] ,[21,22] string[23,28|24,27]="a-b" :[28,29] num[30,31] ,[31,32] num[33,34] :[34,35] num[36,37] ,[37,38] string[39,43|40,42]="01" :[43,44] num[45,46] ,[46,47] string[48,51|49,50]=" " :[51,52] num[53,54] }[55,56] ;[56,57] name[58,59] .[59,60] if[60,62] ;[62,63] name[64,65] [[65,66] string[66,71|67,70]="a-b" ][71,72] ;[72,73] name[74,75] [[75,76] string[76,79|77,78]="1" ][79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,57]
    expression: AssignmentExpression[0,56] operator="="
      left: Identifier[0,1] name="o"
      right: ObjectExpression[4,56]
        properties[0]: Property[6,11] kind="init"
          key: Identifier[6,8] name="if"
          value: Literal[10,11] value=1 raw="1"
        properties[1]: Property[13,21] kind="init"
          key: Identifier[13,18] name="class"
          value: Literal[20,21] value=2 raw="2"
        properties[2]: Property[23,31] kind="init"
          key: Literal[23,28] value="a-b" raw="'a-b'"
          value: Literal[30,31] value=3 raw="3"
        properties[3]: Property[33,37] kind="init"
          key: Literal[33,34] value=1 raw="1"
          value: Literal[36,37] value=4 raw="4"
        properties[4]: Property[39,46] kind="init"
          key: Literal[39,43] value="01" raw="'01'"
          value: Literal[45,46] value=5 raw="5"
        properties[5]: Property[48,54] kind="init"
          key: Literal[48,51] value=" " raw="' '"
          value: Literal[53,54] value=7 raw="7"
  body[1]: ExpressionStatement[58,63]
    expression: MemberExpression[58,62]
      object: Identifier[58,59] name="o"
      property: Identifier[60,62] name="if"
  body[2]: ExpressionStatement[64,73]
    expression: MemberExpression[64,72] computed
      object: Identifier[64,65] name="o"
      property: Literal[66,71] value="a-b" raw="'a-b'"
  body[3]: ExpressionStatement[74,81]
    expression: MemberExpression[74,80] computed
      object: Identifier[74,75] name="o"
      property: Literal[76,79] value="1" raw="'1'"
```

## prints {"mode":"beautify"}: code

```
o = { if: 1, class: 2, "a-b": 3, 1: 4, "01": 5, " ": 7 };
o.if;
o["a-b"];
o["1"];
```

## prints {"mode":"minify"}: code

```
o={if:1,class:2,"a-b":3,1:4,"01":5," ":7};o.if;o["a-b"];o["1"];
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(o={if:1,class:2,"a-b":3,1:4,"01":5," ":7}).if,o["a-b"],o[1];
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(o={if:1,class:2,"a-b":3,1:4,"01":5," ":7}).if,o["a-b"],o[1];
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(o={if:1,class:2,'a-b':3,1:4,'01':5,' ':7}).if,o['a-b'],o[1];
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(o={"if":1,"class":2,"a-b":3,1:4,"01":5," ":7})["if"],o["a-b"],o[1]

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(o={if:1,class:2,"a-b":3,1:4,"01":5," ":7}).if,o[`a-b`],o[1];
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(o={if:1,class:2,"a-b":3,1:4,"01":5," ":7}).if,o[`a-b`],o[1];
```

## prints {"mode":"copy"}: code

```
o = { if: 1, class: 2, 'a-b': 3, 1: 4, '01': 5, ' ': 7 }; o.if; o['a-b']; o['1'];
```
