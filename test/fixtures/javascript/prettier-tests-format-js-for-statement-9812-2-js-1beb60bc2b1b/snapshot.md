## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] name[6,8] name[9,10] )[10,11] comment[12,17|14,17|12,14]// {[18,19] name[19,22] ([22,23] )[23,24] ;[24,25] }[25,26] for[28,31] ([31,32] name[32,33] name[34,36] name[37,38] )[38,39] comment[40,45|42,45|40,42]// {[46,47] }[47,48] for[50,53] ([53,54] name[54,55] name[56,58] name[59,60] )[60,61] comment[62,67|64,67|62,64]// ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ForOfStatement[0,26]
    left: Identifier[4,5] name="x"
    right: Identifier[9,10] name="y"
    body: BlockStatement[18,26]
      body: ExpressionStatement[19,25]
        expression: CallExpression[19,24]
          callee: Identifier[19,22] name="bar"
  body[1]: ForOfStatement[28,48]
    left: Identifier[32,33] name="x"
    right: Identifier[37,38] name="y"
    body: BlockStatement[46,48]
  body[2]: ForOfStatement[50,69]
    left: Identifier[54,55] name="x"
    right: Identifier[59,60] name="y"
    body: EmptyStatement[68,69]
```

## prints {"mode":"beautify"}: code

```
for (x of y) {
  bar();
}

for (x of y) {}

for (x of y) ;
```

## prints {"mode":"minify"}: code

```
for(x of y){bar()}for(x of y){}for(x of y);
```

## prints {"mode":"copy"}: code

```
for(x of y)
// 11
{bar();}

for(x of y)
// 21
{}

for(x of y)
// 31
;

```
