## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,11] )[11,12] name[13,15] [[16,17] ][17,18] )[18,19] ;[19,20] for[21,24] ([25,26] ([26,27] name[27,30] )[30,31] name[32,34] name[35,40] )[40,41] ;[41,42] for[43,46] ([47,48] ([48,49] name[49,52] )[52,53] name[54,56] [[57,58] ][58,59] )[59,60] name[61,66] ;[66,67] name[69,74] function[75,83] name[84,85] ([85,86] )[86,87] {[88,89] for[92,95] name[96,101] ([102,103] name[103,108] name[109,111] [[112,113] ][113,114] )[114,115] ;[115,116] for[119,122] name[123,128] ([129,130] ([130,131] name[131,136] )[136,137] name[138,140] [[141,142] ][142,143] )[143,144] ;[144,145] for[148,151] name[152,157] ([158,159] ([159,160] name[160,163] )[163,164] name[165,167] name[168,173] )[173,174] ;[174,175] for[178,181] name[182,187] ([188,189] ([189,190] name[190,193] )[193,194] name[195,197] [[198,199] ][199,200] )[200,201] name[202,207] ;[207,208] }[209,210] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: ForOfStatement[0,20]
    left: Identifier[6,11] name="async"
    right: ArrayExpression[16,18]
    body: EmptyStatement[19,20]
  body[1]: ForOfStatement[21,42]
    left: Identifier[27,30] name="foo"
    right: Identifier[35,40] name="async"
    body: EmptyStatement[41,42]
  body[2]: ForOfStatement[43,67]
    left: Identifier[49,52] name="foo"
    right: ArrayExpression[57,59]
    body: ExpressionStatement[61,67]
      expression: Identifier[61,66] name="async"
  body[3]: FunctionDeclaration[69,210] async
    id: Identifier[84,85] name="f"
    body: BlockStatement[88,210]
      body[0]: ForOfStatement[92,116] await
        left: Identifier[103,108] name="async"
        right: ArrayExpression[112,114]
        body: EmptyStatement[115,116]
      body[1]: ForOfStatement[119,145] await
        left: Identifier[131,136] name="async"
        right: ArrayExpression[141,143]
        body: EmptyStatement[144,145]
      body[2]: ForOfStatement[148,175] await
        left: Identifier[160,163] name="foo"
        right: Identifier[168,173] name="async"
        body: EmptyStatement[174,175]
      body[3]: ForOfStatement[178,208] await
        left: Identifier[190,193] name="foo"
        right: ArrayExpression[198,200]
        body: ExpressionStatement[202,208]
          expression: Identifier[202,207] name="async"
```

## prints {"mode":"beautify"}: code

```
for ((async) of []) ;
for (foo of async) ;
for (foo of []) async;

async function f() {
  for await (async of []) ;
  for await (async of []) ;
  for await (foo of async) ;
  for await (foo of []) async;
}
```

## prints {"mode":"minify"}: code

```
for((async)of[]);for(foo of async);for(foo of[])async;async function f(){for await(async of[]);for await(async of[]);for await(foo of async);for await(foo of[])async}
```

## prints {"mode":"copy"}: code

```
for ((async) of []);
for ((foo) of async);
for ((foo) of []) async;

async function f() {
  for await (async of []);
  for await ((async) of []);
  for await ((foo) of async);
  for await ((foo) of []) async;
}

```
