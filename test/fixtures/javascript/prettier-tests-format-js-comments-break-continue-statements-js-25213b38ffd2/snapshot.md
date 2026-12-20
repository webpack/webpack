## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] {[9,10] break[13,18] comment[19,32|21,30|19,21]/* ;[32,33] continue[36,44] comment[45,58|47,56|45,47]/* ;[58,59] }[60,61] name[63,67] :[67,68] for[69,72] ([73,74] ;[74,75] ;[75,76] )[76,77] {[78,79] break[82,87] comment[88,101|90,99|88,90]/* name[102,106] ;[106,107] break[110,115] name[116,120] comment[121,134|123,132|121,123]/* ;[134,135] continue[138,146] comment[147,160|149,158|147,149]/* name[161,165] ;[165,166] continue[169,177] name[178,182] comment[183,196|185,194|183,185]/* ;[196,197] }[198,199] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body[0]: ForStatement[0,61]
    body: BlockStatement[9,61]
      body[0]: BreakStatement[13,33]
      body[1]: ContinueStatement[36,59]
  body[1]: LabeledStatement[63,199]
    label: Identifier[63,67] name="loop"
    body: ForStatement[69,199]
      body: BlockStatement[78,199]
        body[0]: BreakStatement[82,107]
          label: Identifier[102,106] name="loop"
        body[1]: BreakStatement[110,135]
          label: Identifier[116,120] name="loop"
        body[2]: ContinueStatement[138,166]
          label: Identifier[161,165] name="loop"
        body[3]: ContinueStatement[169,197]
          label: Identifier[178,182] name="loop"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  break;
  continue;
}

loop: for (;;) {
  break loop;
  break loop;
  continue loop;
  continue loop;
}
```

## prints {"mode":"minify"}: code

```
for(;;){break;continue}loop:for(;;){break loop;break loop;continue loop;continue loop}
```

## prints {"mode":"copy"}: code

```
for (;;) {
  break /* comment */;
  continue /* comment */;
}

loop: for (;;) {
  break /* comment */ loop;
  break loop /* comment */;
  continue /* comment */ loop;
  continue loop /* comment */;
}

```
