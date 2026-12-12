## tokenizes: tokens

```
length 3461, sha256 a0ef2dd56a8d8486
comment[0,14|2,12|0,2]/* comment[15,26|17,24|15,17]/* var[27,30] name[31,32] =[33,34] string[35,38|36,37]="\ud800" ;[38,39] name[40,44] ([44,45] name[45,46] ,[46,47] num[48,49] )[49,50] ;[50,51] name[
…
 )[521,522] ;[522,523] name[524,528] ([528,529] name[529,530] ,[530,531] num[532,534] )[534,535] ;[535,536] name[537,541] ([541,542] name[542,543] ,[543,544] num[545,547] )[547,548] ;[548,549] end=550
```

## parses: tree

```
length 9384, sha256 19997f283a753b5f
Program[0,550] sourceType="module"
  body[0]: VariableDeclaration[27,39] kind="var"
    declarations: VariableDeclarator[31,38]
      id: Identifier[31,32] name="s"
      init: Literal[35,38] value="\
…
t[537,549]
    expression: CallExpression[537,548]
      callee: Identifier[537,541] name="call"
      arguments[0]: Identifier[542,543] name="s"
      arguments[1]: Literal[545,547] value=39 raw="39"
```

## prints {"mode":"beautify"}: code

```
length 527, sha256 568d51d4db9140c6
var s = "\ud800";
call(s, 0);
call(s, 1);
call(s, 2);
call(s, 3);
call(s, 4);
call(s, 5);
call(s, 6);
call(s, 7);
call(s, 8);
call(s, 9);
call(s, 10);
call(s, 11);
call(s, 12);
call(s, 13);
call(s, 14
…
 24);
call(s, 25);
call(s, 26);
call(s, 27);
call(s, 28);
call(s, 29);
call(s, 30);
call(s, 31);
call(s, 32);
call(s, 33);
call(s, 34);
call(s, 35);
call(s, 36);
call(s, 37);
call(s, 38);
call(s, 39);
```

## prints {"mode":"minify"}: code

```
length 445, sha256 d3effd5b9805bf91
var s="\ud800";call(s,0);call(s,1);call(s,2);call(s,3);call(s,4);call(s,5);call(s,6);call(s,7);call(s,8);call(s,9);call(s,10);call(s,11);call(s,12);call(s,13);call(s,14);call(s,15);call(s,16);call(s,1
…
);call(s,22);call(s,23);call(s,24);call(s,25);call(s,26);call(s,27);call(s,28);call(s,29);call(s,30);call(s,31);call(s,32);call(s,33);call(s,34);call(s,35);call(s,36);call(s,37);call(s,38);call(s,39);
```

## prints {"mode":"minify","check":{"fixture":"check"},"mangle":true}: code

```
length 460, sha256 808261bac571f53c
/*! license */
var s="\ud800";call(s,0),call(s,1),call(s,2),call(s,3),call(s,4),call(s,5),call(s,6),call(s,7),call(s,8),call(s,9),call(s,10),call(s,11),call(s,12),call(s,13),call(s,14),call(s,15),call
…
),call(s,22),call(s,23),call(s,24),call(s,25),call(s,26),call(s,27),call(s,28),call(s,29),call(s,30),call(s,31),call(s,32),call(s,33),call(s,34),call(s,35),call(s,36),call(s,37),call(s,38),call(s,39);
```

## prints {"mode":"minify","check":{"fixture":"check"},"mangle":true}: check

```
{"length":460,"license":true,"surrogate":false,"identifiers":0}
```

## prints {"mode":"minify","visit":{"fixture":"countIdentifiers"},"check":{"fixture":"check"}}: check

```
{"length":445,"license":false,"surrogate":false,"identifiers":81}
```

## prints {"mode":"minify","visit":{"fixture":"countIdentifiers"},"check":{"fixture":"check"}}: visits

```
#25 s
#50 call
#75 s
```

## prints {"visit":{"fixture":"countIdentifiers"}}: visits

```
#25 s
#50 call
#75 s
```

## parses {"check":{"fixture":"lengths"}}: check

```
[9384,0]
```

## prints {"mode":"minify","visit":{"fixture":"countIdentifiers"},"check":{"fixture":"check"}}: code

```
length 445, sha256 d3effd5b9805bf91
var s="\ud800";call(s,0);call(s,1);call(s,2);call(s,3);call(s,4);call(s,5);call(s,6);call(s,7);call(s,8);call(s,9);call(s,10);call(s,11);call(s,12);call(s,13);call(s,14);call(s,15);call(s,16);call(s,1
…
);call(s,22);call(s,23);call(s,24);call(s,25);call(s,26);call(s,27);call(s,28);call(s,29);call(s,30);call(s,31);call(s,32);call(s,33);call(s,34);call(s,35);call(s,36);call(s,37);call(s,38);call(s,39);
```

## prints {"mode":"copy"}: code

```
length 602, sha256 801093a0247355f9
"/*! license */\n/* plain */\nvar s = \"\ud800\";\ncall(s, 0);\ncall(s, 1);\ncall(s, 2);\ncall(s, 3);\ncall(s, 4);\ncall(s, 5);\ncall(s, 6);\ncall(s, 7);\ncall(s, 8);\ncall(s, 9);\ncall(s, 10);\ncall(
…
;\ncall(s, 26);\ncall(s, 27);\ncall(s, 28);\ncall(s, 29);\ncall(s, 30);\ncall(s, 31);\ncall(s, 32);\ncall(s, 33);\ncall(s, 34);\ncall(s, 35);\ncall(s, 36);\ncall(s, 37);\ncall(s, 38);\ncall(s, 39);\n"
```
