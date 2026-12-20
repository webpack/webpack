## tokenizes: tokens

```
const[0,5] name[6,36] =[37,38] void[39,43] name[44,62] .[62,63] name[63,81] .[81,82] name[82,91] ;[91,92] const[93,98] name[99,129] =[130,131] void[132,136] string[137,184|138,183]="looooooooooooooooooooooooooooooooooooooooooog" ;[184,185] const[186,191] name[192,222] =[223,224] !/~[225,226] name[226,244] .[244,245] name[245,263] .[263,264] name[264,273] ;[273,274] const[275,280] name[281,311] =[312,313] !/~[314,315] string[315,362|316,361]="looooooooooooooooooooooooooooooooooooooooooog" ;[362,363] const[364,369] name[370,400] =[401,402] void[403,407] void[408,412] name[413,431] .[431,432] name[432,450] .[450,451] name[451,460] ;[460,461] const[462,467] name[468,498] =[499,500] void[501,505] void[506,510] string[511,558|512,557]="looooooooooooooooooooooooooooooooooooooooooog" ;[558,559] const[560,565] name[566,596] =[597,598] !/~[599,600] !/~[600,601] name[601,619] .[619,620] name[620,638] .[638,639] name[639,648] ;[648,649] const[650,655] name[656,686] =[687,688] !/~[689,690] !/~[690,691] string[691,738|692,737]="looooooooooooooooooooooooooooooooooooooooooog" ;[738,739] end=740
```

## parses: tree

```
Program[0,740] sourceType="module"
  body[0]: VariableDeclaration[0,92] kind="const"
    declarations: VariableDeclarator[6,91]
      id: Identifier[6,36] name="loooooooooooooooooooooooooong1"
      init: UnaryExpression[39,91] prefix operator="void"
        argument: MemberExpression[44,91]
          object: MemberExpression[44,81]
            object: Identifier[44,62] name="looooooooooooooong"
            property: Identifier[63,81] name="looooooooooooooong"
          property: Identifier[82,91] name="loooooong"
  body[1]: VariableDeclaration[93,185] kind="const"
    declarations: VariableDeclarator[99,184]
      id: Identifier[99,129] name="loooooooooooooooooooooooooong2"
      init: UnaryExpression[132,184] prefix operator="void"
        argument: Literal[137,184] value="looooooooooooooooooooooooooooooooooooooooooog" raw="\"looooooooooooooooooooooooooooooooooooooooooog\""
  body[2]: VariableDeclaration[186,274] kind="const"
    declarations: VariableDeclarator[192,273]
      id: Identifier[192,222] name="loooooooooooooooooooooooooong3"
      init: UnaryExpression[225,273] prefix operator="!"
        argument: MemberExpression[226,273]
          object: MemberExpression[226,263]
            object: Identifier[226,244] name="looooooooooooooong"
            property: Identifier[245,263] name="looooooooooooooong"
          property: Identifier[264,273] name="loooooong"
  body[3]: VariableDeclaration[275,363] kind="const"
    declarations: VariableDeclarator[281,362]
      id: Identifier[281,311] name="loooooooooooooooooooooooooong4"
      init: UnaryExpression[314,362] prefix operator="!"
        argument: Literal[315,362] value="looooooooooooooooooooooooooooooooooooooooooog" raw="\"looooooooooooooooooooooooooooooooooooooooooog\""
  body[4]: VariableDeclaration[364,461] kind="const"
    declarations: VariableDeclarator[370,460]
      id: Identifier[370,400] name="loooooooooooooooooooooooooong5"
      init: UnaryExpression[403,460] prefix operator="void"
        argument: UnaryExpression[408,460] prefix operator="void"
          argument: MemberExpression[413,460]
            object: MemberExpression[413,450]
              object: Identifier[413,431] name="looooooooooooooong"
              property: Identifier[432,450] name="looooooooooooooong"
            property: Identifier[451,460] name="loooooong"
  body[5]: VariableDeclaration[462,559] kind="const"
    declarations: VariableDeclarator[468,558]
      id: Identifier[468,498] name="loooooooooooooooooooooooooong6"
      init: UnaryExpression[501,558] prefix operator="void"
        argument: UnaryExpression[506,558] prefix operator="void"
          argument: Literal[511,558] value="looooooooooooooooooooooooooooooooooooooooooog" raw="\"looooooooooooooooooooooooooooooooooooooooooog\""
  body[6]: VariableDeclaration[560,649] kind="const"
    declarations: VariableDeclarator[566,648]
      id: Identifier[566,596] name="loooooooooooooooooooooooooong7"
      init: UnaryExpression[599,648] prefix operator="!"
        argument: UnaryExpression[600,648] prefix operator="!"
          argument: MemberExpression[601,648]
            object: MemberExpression[601,638]
              object: Identifier[601,619] name="looooooooooooooong"
              property: Identifier[620,638] name="looooooooooooooong"
            property: Identifier[639,648] name="loooooong"
  body[7]: VariableDeclaration[650,739] kind="const"
    declarations: VariableDeclarator[656,738]
      id: Identifier[656,686] name="loooooooooooooooooooooooooong8"
      init: UnaryExpression[689,738] prefix operator="!"
        argument: UnaryExpression[690,738] prefix operator="!"
          argument: Literal[691,738] value="looooooooooooooooooooooooooooooooooooooooooog" raw="\"looooooooooooooooooooooooooooooooooooooooooog\""
```

## prints {"mode":"beautify"}: code

```
const loooooooooooooooooooooooooong1 =
  void looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong2 =
  void "looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong3 =
  !looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong4 =
  !"looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong5 =
  void void looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong6 =
  void void "looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong7 =
  !!looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong8 =
  !!"looooooooooooooooooooooooooooooooooooooooooog";
```

## prints {"mode":"minify"}: code

```
const loooooooooooooooooooooooooong1=void looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong2=void"looooooooooooooooooooooooooooooooooooooooooog";const loooooooooooooooooooooooooong3=!looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong4=!"looooooooooooooooooooooooooooooooooooooooooog";const loooooooooooooooooooooooooong5=void void looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong6=void void"looooooooooooooooooooooooooooooooooooooooooog";const loooooooooooooooooooooooooong7=!!looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong8=!!"looooooooooooooooooooooooooooooooooooooooooog";
```

## prints {"mode":"copy"}: code

```
const loooooooooooooooooooooooooong1 = void looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong2 = void "looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong3 = !looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong4 = !"looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong5 = void void looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong6 = void void "looooooooooooooooooooooooooooooooooooooooooog";
const loooooooooooooooooooooooooong7 = !!looooooooooooooong.looooooooooooooong.loooooong;
const loooooooooooooooooooooooooong8 = !!"looooooooooooooooooooooooooooooooooooooooooog";

```
