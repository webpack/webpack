## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,21] ,[21,22] name[22,23] )[23,24] {[24,25] return[25,31] [[32,33] new[33,36] ([37,38] num[38,39] ,[39,40] name[41,42] .[42,43] name[43,44] )[44,45] ([45,46] num[46,47] )[47,48] ,[48,49] new[50,53] ([54,55] num[55,56] ,[56,57] name[58,59] )[59,60] ([60,61] )[61,62] ,[62,63] new[64,67] ([68,69] name[69,72] .[72,73] name[73,77] ([77,78] num[78,79] )[79,80] ,[80,81] name[82,83] )[83,84] ([84,85] )[85,86] ,[86,87] new[88,91] ([92,93] num[93,94] ,[94,95] name[96,97] .[97,98] name[98,99] ([99,100] )[100,101] .[101,102] name[102,103] )[103,104] ([104,105] )[105,106] ,[106,107] new[108,111] ([112,113] num[113,114] ,[114,115] name[116,117] [[117,118] name[118,119] ][119,120] )[120,121] ([121,122] num[122,123] )[123,124] ,[124,125] new[126,129] ([130,131] num[131,132] ,[132,133] name[134,135] ?.[135,137] name[137,138] )[138,139] ([139,140] )[140,141] ,[141,142] ([143,144] num[144,145] ,[145,146] name[147,148] .[148,149] name[149,150] )[150,151] ([151,152] num[152,153] )[153,154] ,[154,155] new[156,159] ([160,161] num[161,162] ,[162,163] this[163,167] .[167,168] name[168,169] )[169,170] ][170,171] }[171,172] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body: ExportNamedDeclaration[0,172]
    declaration: FunctionDeclaration[7,172]
      id: Identifier[16,17] name="f"
      params[0]: Identifier[18,21] name="log"
      params[1]: Identifier[22,23] name="k"
      body: BlockStatement[24,172]
        body: ReturnStatement[25,171]
          argument: ArrayExpression[32,171]
            elements[0]: NewExpression[33,48]
              callee: SequenceExpression[38,44]
                expressions[0]: Literal[38,39] value=0 raw="0"
                expressions[1]: MemberExpression[41,44]
                  object: Identifier[41,42] name="a"
                  property: Identifier[43,44] name="b"
              arguments: Literal[46,47] value=2 raw="2"
            elements[1]: NewExpression[50,62]
              callee: SequenceExpression[55,59]
                expressions[0]: Literal[55,56] value=0 raw="0"
                expressions[1]: Identifier[58,59] name="a"
            elements[2]: NewExpression[64,86]
              callee: SequenceExpression[69,83]
                expressions[0]: CallExpression[69,80]
                  callee: MemberExpression[69,77]
                    object: Identifier[69,72] name="log"
                    property: Identifier[73,77] name="push"
                  arguments: Literal[78,79] value=1 raw="1"
                expressions[1]: Identifier[82,83] name="a"
            elements[3]: NewExpression[88,106]
              callee: SequenceExpression[93,103]
                expressions[0]: Literal[93,94] value=0 raw="0"
                expressions[1]: MemberExpression[96,103]
                  object: CallExpression[96,101]
                    callee: MemberExpression[96,99]
                      object: Identifier[96,97] name="a"
                      property: Identifier[98,99] name="b"
                  property: Identifier[102,103] name="c"
            elements[4]: NewExpression[108,124]
              callee: SequenceExpression[113,120]
                expressions[0]: Literal[113,114] value=0 raw="0"
                expressions[1]: MemberExpression[116,120] computed
                  object: Identifier[116,117] name="a"
                  property: Identifier[118,119] name="k"
              arguments: Literal[122,123] value=1 raw="1"
            elements[5]: NewExpression[126,141]
              callee: SequenceExpression[131,138]
                expressions[0]: Literal[131,132] value=0 raw="0"
                expressions[1]: ChainExpression[134,138]
                  expression: MemberExpression[134,138] optional
                    object: Identifier[134,135] name="a"
                    property: Identifier[137,138] name="b"
            elements[6]: CallExpression[143,154]
              callee: SequenceExpression[144,150]
                expressions[0]: Literal[144,145] value=0 raw="0"
                expressions[1]: MemberExpression[147,150]
                  object: Identifier[147,148] name="a"
                  property: Identifier[149,150] name="b"
              arguments: Literal[152,153] value=1 raw="1"
            elements[7]: NewExpression[156,170]
              callee: SequenceExpression[161,169]
                expressions[0]: Literal[161,162] value=0 raw="0"
                expressions[1]: MemberExpression[163,169]
                  object: ThisExpression[163,167]
                  property: Identifier[168,169] name="x"
```

## prints {"mode":"beautify"}: code

```
export function f(log, k) {
  return [
    new (0, a.b)(2),
    new (0, a)(),
    new (log.push(1), a)(),
    new (0, a.b().c)(),
    new (0, a[k])(1),
    new (0, a?.b)(),
    (0, a.b)(1),
    new (0, this.x)()
  ];
}
```

## prints {"mode":"minify"}: code

```
export function f(log,k){return[new(0,a.b)(2),new(0,a),new(log.push(1),a),new(0,a.b().c),new(0,a[k])(1),new(0,a?.b),(0,a.b)(1),new(0,this.x)]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(n,e){return[new a.b(2),new a,new(n.push(1),a),new(0,a.b().c),new a[e](1),new(0,a?.b),(0,a.b)(1),new this.x]}
```

## prints {"mode":"copy"}: code

```
export function f(log,k){return [new (0, a.b)(2), new (0, a)(), new (log.push(1), a)(), new (0, a.b().c)(), new (0, a[k])(1), new (0, a?.b)(), (0, a.b)(1), new (0,this.x)]}
```
