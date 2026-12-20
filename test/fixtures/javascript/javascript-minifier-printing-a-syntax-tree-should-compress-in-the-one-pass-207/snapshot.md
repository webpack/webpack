## tokenizes: tokens

```
while[0,5] ([5,6] name[6,7] )[7,8] {[8,9] ;[9,10] }[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: WhileStatement[0,11]
    test: Identifier[6,7] name="a"
    body: BlockStatement[8,11]
      body: EmptyStatement[9,10]
```

## prints {"mode":"beautify"}: code

```
while (a) {}
```

## prints {"mode":"minify"}: code

```
while(a){}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;a;);
```

## prints {"mode":"copy"}: code

```
while(a){;}
```
