## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,20] =[21,22] new[23,26] .[26,27] name[27,33] ;[33,34] name[37,43] name[44,45] =[46,47] ([48,49] name[49,52] =[53,54] num[55,56] +/-[57,58] name[59,62] ([62,63] new[63,66] .[66,67] name[67,73] )[73,74] )[74,75] ;[75,76] name[79,85] name[86,87] =[88,89] ([90,91] )[91,92] =>[93,95] new[96,99] .[99,100] name[100,106] ;[106,107] name[110,116] name[117,118] =[119,120] ([121,122] name[122,125] =[126,127] new[128,131] .[131,132] name[132,138] )[138,139] =>[140,142] {[143,144] }[144,145] ;[145,146] name[149,150] =[151,152] new[153,156] .[156,157] name[157,163] ;[163,164] name[167,168] =[169,170] ([171,172] name[172,175] =[176,177] num[178,179] +/-[180,181] name[182,185] ([185,186] new[186,189] .[189,190] name[190,196] )[196,197] )[197,198] ;[198,199] name[202,203] =[204,205] ([206,207] )[207,208] =>[209,211] new[212,215] .[215,216] name[216,222] ;[222,223] name[226,227] =[228,229] ([230,231] name[231,234] =[235,236] new[237,240] .[240,241] name[241,247] )[247,248] =>[249,251] {[252,253] }[253,254] ;[254,255] }[256,257] end=258
```

## parses: tree

```
Program[0,258] sourceType="module"
  body: ClassDeclaration[0,257]
    id: Identifier[6,7] name="X"
    body: ClassBody[8,257]
      body[0]: PropertyDefinition[12,34] static
        key: Identifier[19,20] name="a"
        value: MetaProperty[23,33]
          meta: Identifier[23,26] name="new"
          property: Identifier[27,33] name="target"
      body[1]: PropertyDefinition[37,76] static
        key: Identifier[44,45] name="b"
        value: AssignmentExpression[49,74] operator="="
          left: Identifier[49,52] name="foo"
          right: BinaryExpression[55,74] operator="+"
            left: Literal[55,56] value=1 raw="1"
            right: CallExpression[59,74]
              callee: Identifier[59,62] name="bar"
              arguments: MetaProperty[63,73]
                meta: Identifier[63,66] name="new"
                property: Identifier[67,73] name="target"
      body[2]: PropertyDefinition[79,107] static
        key: Identifier[86,87] name="c"
        value: ArrowFunctionExpression[90,106] expression
          body: MetaProperty[96,106]
            meta: Identifier[96,99] name="new"
            property: Identifier[100,106] name="target"
      body[3]: PropertyDefinition[110,146] static
        key: Identifier[117,118] name="d"
        value: ArrowFunctionExpression[121,145]
          params: AssignmentPattern[122,138]
            left: Identifier[122,125] name="foo"
            right: MetaProperty[128,138]
              meta: Identifier[128,131] name="new"
              property: Identifier[132,138] name="target"
          body: BlockStatement[143,145]
      body[4]: PropertyDefinition[149,164]
        key: Identifier[149,150] name="e"
        value: MetaProperty[153,163]
          meta: Identifier[153,156] name="new"
          property: Identifier[157,163] name="target"
      body[5]: PropertyDefinition[167,199]
        key: Identifier[167,168] name="f"
        value: AssignmentExpression[172,197] operator="="
          left: Identifier[172,175] name="foo"
          right: BinaryExpression[178,197] operator="+"
            left: Literal[178,179] value=1 raw="1"
            right: CallExpression[182,197]
              callee: Identifier[182,185] name="bar"
              arguments: MetaProperty[186,196]
                meta: Identifier[186,189] name="new"
                property: Identifier[190,196] name="target"
      body[6]: PropertyDefinition[202,223]
        key: Identifier[202,203] name="g"
        value: ArrowFunctionExpression[206,222] expression
          body: MetaProperty[212,222]
            meta: Identifier[212,215] name="new"
            property: Identifier[216,222] name="target"
      body[7]: PropertyDefinition[226,255]
        key: Identifier[226,227] name="h"
        value: ArrowFunctionExpression[230,254]
          params: AssignmentPattern[231,247]
            left: Identifier[231,234] name="foo"
            right: MetaProperty[237,247]
              meta: Identifier[237,240] name="new"
              property: Identifier[241,247] name="target"
          body: BlockStatement[252,254]
```

## prints {"mode":"beautify"}: code

```
class X {
  static a=new.target;
  static b=foo = 1 + bar(new.target);
  static c=() => new.target;
  static d=(foo = new.target) => {};
  e=new.target;
  f=foo = 1 + bar(new.target);
  g=() => new.target;
  h=(foo = new.target) => {};
}
```

## prints {"mode":"minify"}: code

```
class X{static a=new.target;static b=foo=1+bar(new.target);static c=()=>new.target;static d=(foo=new.target)=>{};e=new.target;f=foo=1+bar(new.target);g=()=>new.target;h=(foo=new.target)=>{}}
```

## prints {"mode":"copy"}: code

```
class X {
  static a = new.target;
  static b = (foo = 1 + bar(new.target));
  static c = () => new.target;
  static d = (foo = new.target) => {};
  e = new.target;
  f = (foo = 1 + bar(new.target));
  g = () => new.target;
  h = (foo = new.target) => {};
}

```
