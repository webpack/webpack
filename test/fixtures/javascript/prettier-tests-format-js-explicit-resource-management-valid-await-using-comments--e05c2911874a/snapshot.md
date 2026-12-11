## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] {[21,22] comment[25,30|27,28|25,27]/* name[30,35] comment[35,40|37,38|35,37]/* name[40,45] comment[45,50|47,48|45,47]/* name[50,51] comment[51,56|53,54|51,53]/* =[56,57] comment[57,62|59,60|57,59]/* name[62,63] ([63,64] )[64,65] comment[65,70|67,68|65,67]/* ;[70,71] }[72,73] {[74,75] comment[78,83|80,81|78,80]/* for[83,86] comment[86,91|88,89|86,88]/* ([91,92] comment[92,97|94,95|92,94]/* name[97,102] comment[102,107|104,105|102,104]/* name[107,112] comment[112,117|114,115|112,114]/* name[117,118] comment[118,123|120,121|118,120]/* =[123,124] comment[124,129|126,127|124,126]/* name[129,130] comment[130,135|132,133|130,132]/* ;[135,136] comment[136,141|138,139|136,138]/* ;[141,142] comment[142,147|144,145|142,144]/* )[147,148] comment[148,154|150,152|148,150]/* ;[154,155] }[156,157] {[158,159] comment[162,167|164,165|162,164]/* for[167,170] comment[170,175|172,173|170,172]/* ([175,176] comment[176,181|178,179|176,178]/* name[181,186] comment[186,191|188,189|186,188]/* name[191,196] comment[196,201|198,199|196,198]/* name[201,202] comment[202,207|204,205|202,204]/* name[207,209] comment[209,214|211,212|209,211]/* name[214,215] comment[215,220|217,218|215,217]/* )[220,221] comment[221,226|223,224|221,223]/* ;[226,227] }[228,229] {[230,231] comment[234,239|236,237|234,236]/* for[239,242] comment[242,247|244,245|242,244]/* name[247,252] comment[252,257|254,255|252,254]/* ([257,258] comment[258,263|260,261|258,260]/* name[263,268] comment[268,273|270,271|268,270]/* name[273,278] comment[278,283|280,281|278,280]/* name[283,284] comment[284,289|286,287|284,286]/* name[289,291] comment[291,296|293,294|291,293]/* name[296,297] comment[297,302|299,300|297,299]/* )[302,303] comment[303,308|305,306|303,305]/* ;[308,309] }[310,311] }[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body: FunctionDeclaration[0,313] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,313]
      body[0]: BlockStatement[21,73]
        body: VariableDeclaration[30,71] kind="await using"
          declarations: VariableDeclarator[50,65]
            id: Identifier[50,51] name="b"
            init: CallExpression[62,65]
              callee: Identifier[62,63] name="f"
      body[1]: BlockStatement[74,157]
        body: ForStatement[83,155]
          init: VariableDeclaration[97,130] kind="await using"
            declarations: VariableDeclarator[117,130]
              id: Identifier[117,118] name="b"
              init: Identifier[129,130] name="x"
          body: EmptyStatement[154,155]
      body[2]: BlockStatement[158,229]
        body: ForOfStatement[167,227]
          left: VariableDeclaration[181,202] kind="await using"
            declarations: VariableDeclarator[201,202]
              id: Identifier[201,202] name="b"
          right: Identifier[214,215] name="x"
          body: EmptyStatement[226,227]
      body[3]: BlockStatement[230,311]
        body: ForOfStatement[239,309] await
          left: VariableDeclaration[263,284] kind="await using"
            declarations: VariableDeclarator[283,284]
              id: Identifier[283,284] name="b"
          right: Identifier[296,297] name="x"
          body: EmptyStatement[308,309]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  {
    await using b = f();
  }
  {
    for (await using b = x; ;) ;
  }
  {
    for (await using b of x) ;
  }
  {
    for await (await using b of x) ;
  }
}
```

## prints {"mode":"minify"}: code

```
async function f(){{await using b=f()}{for(await using b=x;;);}{for(await using b of x);}{for await(await using b of x);}}
```

## prints {"mode":"copy"}: code

```
async function f() {
{
  /*0*/await/*1*/using/*2*/b/*3*/=/*4*/f()/*5*/;
}
{
  /*0*/for/*1*/(/*2*/await/*3*/using/*4*/b/*5*/=/*6*/x/*7*/;/*8*/;/*9*/)/*10*/;
}
{
  /*0*/for/*1*/(/*2*/await/*3*/using/*4*/b/*5*/of/*6*/x/*7*/)/*8*/;
}
{
  /*0*/for/*1*/await/*2*/(/*3*/await/*4*/using/*5*/b/*6*/of/*7*/x/*8*/)/*9*/;
}
}

```
