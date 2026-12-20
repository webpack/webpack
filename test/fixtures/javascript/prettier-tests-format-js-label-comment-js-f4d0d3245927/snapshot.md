## tokenizes: tokens

```
{[0,1] name[4,13] :[13,14] comment[15,32|17,32|15,17]// for[35,38] ([39,40] ;[40,41] ;[41,42] )[42,43] {[44,45] }[45,46] }[47,48] {[49,50] name[53,62] :[62,63] comment[66,83|68,83|66,68]// for[86,89] ([90,91] ;[91,92] ;[93,94] )[94,95] {[96,97] }[98,99] }[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: BlockStatement[0,48]
    body: LabeledStatement[4,46]
      label: Identifier[4,13] name="inf_leave"
      body: ForStatement[35,46]
        body: BlockStatement[44,46]
  body[1]: BlockStatement[49,101]
    body: LabeledStatement[53,99]
      label: Identifier[53,62] name="inf_leave"
      body: ForStatement[86,99]
        body: BlockStatement[96,99]
```

## prints {"mode":"beautify"}: code

```
{
  inf_leave: for (;;) {}
}
{
  inf_leave: for (;;) {}
}
```

## prints {"mode":"minify"}: code

```
{inf_leave:for(;;){}}{inf_leave:for(;;){}}
```

## prints {"mode":"copy"}: code

```
{
  inf_leave: // goto emulation
  for (;;) {}
}
{
  inf_leave:
  // goto emulation
  for (; ;) { }
}

```
