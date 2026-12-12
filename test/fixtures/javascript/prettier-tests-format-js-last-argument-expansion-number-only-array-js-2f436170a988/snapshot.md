## tokenizes: tokens

```
name[0,11] ([11,12] name[12,16] ,[16,17] [[18,19] name[22,31] ([31,32] [[32,33] +/-[33,34] num[34,37] ,[37,38] num[39,42] ,[42,43] num[44,45] ][45,46] )[46,47] ,[47,48] name[51,73] ([73,74] name[74,78] .[78,79] name[79,94] ,[94,95] name[96,100] .[100,101] name[101,107] [[107,108] string[108,121|109,120]="monkey_flat" ][121,122] ,[122,123] [[124,125] num[125,126] ,[126,127] num[128,129] ,[129,130] num[131,134] ,[134,135] num[136,137] ][137,138] )[138,139] ,[139,140] ][141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body: ExpressionStatement[0,144]
    expression: CallExpression[0,143]
      callee: Identifier[0,11] name="instantiate"
      arguments[0]: Identifier[12,16] name="game"
      arguments[1]: ArrayExpression[18,142]
        elements[0]: CallExpression[22,47]
          callee: Identifier[22,31] name="transform"
          arguments: ArrayExpression[32,46]
            elements[0]: UnaryExpression[33,37] prefix operator="-"
              argument: Literal[34,37] value=0.7 raw="0.7"
            elements[1]: Literal[39,42] value=0.5 raw="0.5"
            elements[2]: Literal[44,45] value=0 raw="0"
        elements[1]: CallExpression[51,139]
          callee: Identifier[51,73] name="render_colored_diffuse"
          arguments[0]: MemberExpression[74,94]
            object: Identifier[74,78] name="game"
            property: Identifier[79,94] name="MaterialDiffuse"
          arguments[1]: MemberExpression[96,122] computed
            object: MemberExpression[96,107]
              object: Identifier[96,100] name="game"
              property: Identifier[101,107] name="Meshes"
            property: Literal[108,121] value="monkey_flat" raw="\"monkey_flat\""
          arguments[2]: ArrayExpression[124,138]
            elements[0]: Literal[125,126] value=1 raw="1"
            elements[1]: Literal[128,129] value=1 raw="1"
            elements[2]: Literal[131,134] value=0.3 raw="0.3"
            elements[3]: Literal[136,137] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
instantiate(
  game,
  [
    transform([-.7, .5, 0]),
    render_colored_diffuse(
      game.MaterialDiffuse,
      game.Meshes["monkey_flat"],
      [1, 1, .3, 1]
    )
  ]
);
```

## prints {"mode":"minify"}: code

```
instantiate(game,[transform([-.7,.5,0]),render_colored_diffuse(game.MaterialDiffuse,game.Meshes["monkey_flat"],[1,1,.3,1])]);
```

## prints {"mode":"copy"}: code

```
instantiate(game, [
  transform([-0.7, 0.5, 0]),
  render_colored_diffuse(game.MaterialDiffuse, game.Meshes["monkey_flat"], [1, 1, 0.3, 1]),
]);

```
