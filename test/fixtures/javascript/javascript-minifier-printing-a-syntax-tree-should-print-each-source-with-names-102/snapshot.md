## tokenizes: tokens

```
name[0,1] .[1,2] if[2,4] ;[4,5] name[6,7] [[7,8] string[8,12|9,11]="if" ][12,13] ;[13,14] name[15,16] .[16,17] name[17,19] ;[19,20] name[21,22] ?.[22,24] name[24,26] ;[26,27] name[28,29] .[29,30] name[30,31] ;[31,32] name[33,34] [[34,35] string[35,38|36,37]="b" ][38,39] ;[39,40] name[41,42] [[42,43] num[43,44] ][44,45] ;[45,46] name[47,48] ?.[48,50] [[50,51] num[51,52] ][52,53] ;[53,54] this[55,59] .[59,60] name[60,61] ;[61,62] function[63,71] name[72,73] ([73,74] )[74,75] {[76,77] new[78,81] .[81,82] name[82,88] }[89,90] import[91,97] .[97,98] name[98,102] ;[102,103] name[104,105] .[105,106] name[106,107] .[107,108] name[108,109] .[109,110] name[110,111] ;[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: MemberExpression[0,4]
      object: Identifier[0,1] name="a"
      property: Identifier[2,4] name="if"
  body[1]: ExpressionStatement[6,14]
    expression: MemberExpression[6,13] computed
      object: Identifier[6,7] name="a"
      property: Literal[8,12] value="if" raw="'if'"
  body[2]: ExpressionStatement[15,20]
    expression: MemberExpression[15,19]
      object: Identifier[15,16] name="a"
      property: Identifier[17,19] name="𐊧"
  body[3]: ExpressionStatement[21,27]
    expression: ChainExpression[21,26]
      expression: MemberExpression[21,26] optional
        object: Identifier[21,22] name="a"
        property: Identifier[24,26] name="𐊧"
  body[4]: ExpressionStatement[28,32]
    expression: MemberExpression[28,31]
      object: Identifier[28,29] name="a"
      property: Identifier[30,31] name="ゟ"
  body[5]: ExpressionStatement[33,40]
    expression: MemberExpression[33,39] computed
      object: Identifier[33,34] name="a"
      property: Literal[35,38] value="b" raw="'b'"
  body[6]: ExpressionStatement[41,46]
    expression: MemberExpression[41,45] computed
      object: Identifier[41,42] name="a"
      property: Literal[43,44] value=0 raw="0"
  body[7]: ExpressionStatement[47,54]
    expression: ChainExpression[47,53]
      expression: MemberExpression[47,53] computed optional
        object: Identifier[47,48] name="a"
        property: Literal[51,52] value=0 raw="0"
  body[8]: ExpressionStatement[55,62]
    expression: MemberExpression[55,61]
      object: ThisExpression[55,59]
      property: Identifier[60,61] name="x"
  body[9]: FunctionDeclaration[63,90]
    id: Identifier[72,73] name="n"
    body: BlockStatement[76,90]
      body: ExpressionStatement[78,88]
        expression: MetaProperty[78,88]
          meta: Identifier[78,81] name="new"
          property: Identifier[82,88] name="target"
  body[10]: ExpressionStatement[91,103]
    expression: MetaProperty[91,102]
      meta: Identifier[91,97] name="import"
      property: Identifier[98,102] name="meta"
  body[11]: ExpressionStatement[104,112]
    expression: MemberExpression[104,111]
      object: MemberExpression[104,109]
        object: MemberExpression[104,107]
          object: Identifier[104,105] name="a"
          property: Identifier[106,107] name="b"
        property: Identifier[108,109] name="c"
      property: Identifier[110,111] name="d"
```

## prints {"mode":"beautify"}: code

```
a.if;
a["if"];
a["𐊧"];
a?.["𐊧"];
a.ゟ;
a["b"];
a[0];
a?.[0];
this.x;
function n() {
  new.target;
}
import.meta;
a.b.c.d;
```

## prints {"mode":"minify"}: code

```
a.if;a["if"];a["𐊧"];a?.["𐊧"];a.ゟ;a["b"];a[0];a?.[0];this.x;function n(){new.target}import.meta;a.b.c.d;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a.if,a.if,a["𐊧"],a?.["𐊧"],a.ゟ,a.b,a[0],a?.[0],this.x;function n(){}a.b.c.d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a.if,a.if,a["𐊧"],a?.["𐊧"],a.ゟ,a.b,a[0],a?.[0],this.x;function n(){}a.b.c.d;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a.if,a.if,a.\u{102a7},a?.\u{102a7},a.\u309f,a.b,a[0],a?.[0],this.x;function n(){}a.b.c.d;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a["if"],a["if"],a["𐊧"],a?.["𐊧"],a.ゟ,a.b,a[0],a?.[0],this.x
function n(){}a.b.c.d

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a.if,a.if,a.𐊧,a?.𐊧,a.ゟ,a.b,a[0],a?.[0],this.x;function n(){}a.b.c.d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a.if,a.if,a.𐊧,a?.𐊧,a.ゟ,a.b,a[0],a?.[0],this.x;function n(){}a.b.c.d;
```

## prints {"mode":"copy"}: code

```
a.if; a['if']; a.𐊧; a?.𐊧; a.ゟ; a['b']; a[0]; a?.[0]; this.x; function n() { new.target } import.meta; a.b.c.d;
```
