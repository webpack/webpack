## tokenizes: tokens

```
{[0,1] name[4,9] comment[10,17|12,15|10,12]/* name[18,19] =[20,21] name[22,25] ([25,26] )[26,27] ,[27,28] comment[29,36|31,34|29,31]/* name[37,38] =[39,40] name[41,44] ([44,45] )[45,46] }[47,48] for[50,53] ([53,54] name[54,59] comment[60,67|62,65|60,62]/* name[68,69] =[70,71] name[72,75] ([75,76] )[76,77] ,[77,78] comment[79,86|81,84|79,81]/* name[87,88] =[89,90] name[91,94] ([94,95] )[95,96] ;[96,97] ;[97,98] )[98,99] ;[99,100] for[102,105] ([105,106] name[106,111] comment[112,119|114,117|112,114]/* name[120,123] name[124,126] name[127,130] ([130,131] )[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: BlockStatement[0,48]
    body: VariableDeclaration[4,46] kind="using"
      declarations[0]: VariableDeclarator[18,27]
        id: Identifier[18,19] name="a"
        init: CallExpression[22,27]
          callee: Identifier[22,25] name="foo"
      declarations[1]: VariableDeclarator[37,46]
        id: Identifier[37,38] name="b"
        init: CallExpression[41,46]
          callee: Identifier[41,44] name="foo"
  body[1]: ForStatement[50,100]
    init: VariableDeclaration[54,96] kind="using"
      declarations[0]: VariableDeclarator[68,77]
        id: Identifier[68,69] name="a"
        init: CallExpression[72,77]
          callee: Identifier[72,75] name="foo"
      declarations[1]: VariableDeclarator[87,96]
        id: Identifier[87,88] name="b"
        init: CallExpression[91,96]
          callee: Identifier[91,94] name="foo"
    body: EmptyStatement[99,100]
  body[2]: ForOfStatement[102,134]
    left: VariableDeclaration[106,123] kind="using"
      declarations: VariableDeclarator[120,123]
        id: Identifier[120,123] name="foo"
    right: CallExpression[127,132]
      callee: Identifier[127,130] name="bar"
    body: EmptyStatement[133,134]
```

## prints {"mode":"beautify"}: code

```
{
  using a = foo(), b = foo();
}

for (using a = foo(), b = foo(); ;) ;

for (using foo of bar()) ;
```

## prints {"mode":"minify"}: code

```
{using a=foo(),b=foo()}for(using a=foo(),b=foo();;);for(using foo of bar());
```

## prints {"mode":"copy"}: code

```
{
  using /* 1 */ a = foo(), /* 2 */ b = foo()
}

for(using /* 1 */ a = foo(), /* 2 */ b = foo();;);

for(using /* 1 */ foo of bar());

```
