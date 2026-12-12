## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,34] =[35,36] {[37,38] name[43,47] :[47,48] string[49,63|50,62]="refreshToken" ,[63,64] name[69,72] :[72,73] this[74,78] .[78,79] name[79,82] ,[82,83] name[88,92] :[92,93] this[94,98] .[98,99] name[99,103] ,[103,104] comment[108,126|110,126|108,110]// name[131,134] :[134,135] name[136,139] +/-[140,141] ([142,143] num[143,145] *[146,147] num[148,150] *[151,152] num[153,155] *[156,157] num[158,160] )[160,161] ,[161,162] comment[163,175|165,175|163,165]// }[178,179] ;[179,180] export[182,188] default[189,196] {[197,198] comment[201,219|203,219|201,203]// name[222,233] :[233,234] string[235,244|236,243]="  0\r\n" +/-[245,246] string[262,272|263,271]="0 00\r\n" +/-[273,274] string[290,301|291,300]="00000\r\n" +/-[302,303] string[319,328|320,327]="0 0\r\n" +/-[329,330] string[346,351|347,350]="0 0" ,[351,352] comment[356,374|358,374|356,358]// name[377,381] :[381,382] string[383,394|384,393]="00000\r\n" +/-[395,396] string[405,416|406,415]="00000\r\n" +/-[417,418] string[427,438|428,437]="00000\r\n" +/-[439,440] string[449,460|450,459]="00000\r\n" +/-[461,462] string[471,478|472,477]="00000" ,[478,479] comment[483,501|485,501|483,485]// name[504,510] :[510,511] string[512,519|513,518]="0\r\n" +/-[520,521] string[532,540|533,539]=" 0\r\n" +/-[541,542] string[553,562|554,561]="000\r\n" +/-[563,564] string[575,585|576,584]="00 0\r\n" +/-[586,587] string[598,605|599,604]="00000" ,[605,606] comment[610,628|612,628|610,612]// name[631,636] :[636,637] string[638,649|639,648]="0   0\r\n" +/-[650,651] string[661,672|662,671]="00 00\r\n" +/-[673,674] string[684,695|685,694]="00000\r\n" +/-[696,697] string[707,718|708,717]="0 0 0\r\n" +/-[719,720] string[730,737|731,736]="00000" ,[737,738] comment[742,760|744,760|742,744]// name[763,767] :[767,768] string[769,780|770,779]="00000\r\n" +/-[781,782] string[791,802|792,801]="0   0\r\n" +/-[803,804] string[813,824|814,823]="0   0\r\n" +/-[825,826] string[835,846|836,845]="0   0\r\n" +/-[847,848] string[857,864|858,863]="00000" ,[864,865] comment[869,887|871,887|869,871]// name[890,893] :[893,894] string[895,906|896,905]="00 00\r\n" +/-[907,908] string[916,927|917,926]="00000\r\n" +/-[928,929] string[937,948|938,947]="0   0\r\n" +/-[949,950] string[958,969|959,968]="0 0 0\r\n" +/-[970,971] string[979,986|980,985]=" 000 " }[987,988] end=989
```

## parses: tree

```
Program[0,989] sourceType="module"
  body[0]: VariableDeclaration[9,180] kind="const"
    declarations: VariableDeclarator[15,179]
      id: Identifier[15,34] name="refreshTokenPayload"
      init: ObjectExpression[37,179]
        properties[0]: Property[43,63] kind="init"
          key: Identifier[43,47] name="type"
          value: Literal[49,63] value="refreshToken" raw="'refreshToken'"
        properties[1]: Property[69,82] kind="init"
          key: Identifier[69,72] name="sub"
          value: MemberExpression[74,82]
            object: ThisExpression[74,78]
            property: Identifier[79,82] name="_id"
        properties[2]: Property[88,103] kind="init"
          key: Identifier[88,92] name="role"
          value: MemberExpression[94,103]
            object: ThisExpression[94,98]
            property: Identifier[99,103] name="role"
        properties[3]: Property[131,161] kind="init"
          key: Identifier[131,134] name="exp"
          value: BinaryExpression[136,161] operator="+"
            left: Identifier[136,139] name="now"
            right: BinaryExpression[143,160] operator="*"
              left: BinaryExpression[143,155] operator="*"
                left: BinaryExpression[143,150] operator="*"
                  left: Literal[143,145] value=60 raw="60"
                  right: Literal[148,150] value=60 raw="60"
                right: Literal[153,155] value=24 raw="24"
              right: Literal[158,160] value=90 raw="90"
  body[1]: ExportDefaultDeclaration[182,988]
    declaration: ObjectExpression[197,988]
      properties[0]: Property[222,351] kind="init"
        key: Identifier[222,233] name="protagonist"
        value: BinaryExpression[235,351] operator="+"
          left: BinaryExpression[235,328] operator="+"
            left: BinaryExpression[235,301] operator="+"
              left: BinaryExpression[235,272] operator="+"
                left: Literal[235,244] value="  0\r\n" raw="\"  0\\r\\n\""
                right: Literal[262,272] value="0 00\r\n" raw="\"0 00\\r\\n\""
              right: Literal[290,301] value="00000\r\n" raw="\"00000\\r\\n\""
            right: Literal[319,328] value="0 0\r\n" raw="\"0 0\\r\\n\""
          right: Literal[346,351] value="0 0" raw="\"0 0\""
      properties[1]: Property[377,478] kind="init"
        key: Identifier[377,381] name="wall"
        value: BinaryExpression[383,478] operator="+"
          left: BinaryExpression[383,460] operator="+"
            left: BinaryExpression[383,438] operator="+"
              left: BinaryExpression[383,416] operator="+"
                left: Literal[383,394] value="00000\r\n" raw="\"00000\\r\\n\""
                right: Literal[405,416] value="00000\r\n" raw="\"00000\\r\\n\""
              right: Literal[427,438] value="00000\r\n" raw="\"00000\\r\\n\""
            right: Literal[449,460] value="00000\r\n" raw="\"00000\\r\\n\""
          right: Literal[471,478] value="00000" raw="\"00000\""
      properties[2]: Property[504,605] kind="init"
        key: Identifier[504,510] name="cheese"
        value: BinaryExpression[512,605] operator="+"
          left: BinaryExpression[512,585] operator="+"
            left: BinaryExpression[512,562] operator="+"
              left: BinaryExpression[512,540] operator="+"
                left: Literal[512,519] value="0\r\n" raw="\"0\\r\\n\""
                right: Literal[532,540] value=" 0\r\n" raw="\" 0\\r\\n\""
              right: Literal[553,562] value="000\r\n" raw="\"000\\r\\n\""
            right: Literal[575,585] value="00 0\r\n" raw="\"00 0\\r\\n\""
          right: Literal[598,605] value="00000" raw="\"00000\""
      properties[3]: Property[631,737] kind="init"
        key: Identifier[631,636] name="enemy"
        value: BinaryExpression[638,737] operator="+"
          left: BinaryExpression[638,718] operator="+"
            left: BinaryExpression[638,695] operator="+"
              left: BinaryExpression[638,672] operator="+"
                left: Literal[638,649] value="0   0\r\n" raw="\"0   0\\r\\n\""
                right: Literal[661,672] value="00 00\r\n" raw="\"00 00\\r\\n\""
              right: Literal[684,695] value="00000\r\n" raw="\"00000\\r\\n\""
            right: Literal[707,718] value="0 0 0\r\n" raw="\"0 0 0\\r\\n\""
          right: Literal[730,737] value="00000" raw="\"00000\""
      properties[4]: Property[763,864] kind="init"
        key: Identifier[763,767] name="home"
        value: BinaryExpression[769,864] operator="+"
          left: BinaryExpression[769,846] operator="+"
            left: BinaryExpression[769,824] operator="+"
              left: BinaryExpression[769,802] operator="+"
                left: Literal[769,780] value="00000\r\n" raw="\"00000\\r\\n\""
                right: Literal[791,802] value="0   0\r\n" raw="\"0   0\\r\\n\""
              right: Literal[813,824] value="0   0\r\n" raw="\"0   0\\r\\n\""
            right: Literal[835,846] value="0   0\r\n" raw="\"0   0\\r\\n\""
          right: Literal[857,864] value="00000" raw="\"00000\""
      properties[5]: Property[890,986] kind="init"
        key: Identifier[890,893] name="dog"
        value: BinaryExpression[895,986] operator="+"
          left: BinaryExpression[895,969] operator="+"
            left: BinaryExpression[895,948] operator="+"
              left: BinaryExpression[895,927] operator="+"
                left: Literal[895,906] value="00 00\r\n" raw="\"00 00\\r\\n\""
                right: Literal[916,927] value="00000\r\n" raw="\"00000\\r\\n\""
              right: Literal[937,948] value="0   0\r\n" raw="\"0   0\\r\\n\""
            right: Literal[958,969] value="0 0 0\r\n" raw="\"0 0 0\\r\\n\""
          right: Literal[979,986] value=" 000 " raw="\" 000 \""
```

## prints {"mode":"beautify"}: code

```
const refreshTokenPayload =
  {
    type: "refreshToken",
    sub: this._id,
    role: this.role,
    exp: now + 60 * 60 * 24 * 90
  };
export default {
  protagonist: "  0\r\n" + "0 00\r\n" + "00000\r\n" + "0 0\r\n" + "0 0",
  wall: "00000\r\n" + "00000\r\n" + "00000\r\n" + "00000\r\n" + "00000",
  cheese: "0\r\n" + " 0\r\n" + "000\r\n" + "00 0\r\n" + "00000",
  enemy: "0   0\r\n" + "00 00\r\n" + "00000\r\n" + "0 0 0\r\n" + "00000",
  home: "00000\r\n" + "0   0\r\n" + "0   0\r\n" + "0   0\r\n" + "00000",
  dog: "00 00\r\n" + "00000\r\n" + "0   0\r\n" + "0 0 0\r\n" + " 000 "
};
```

## prints {"mode":"minify"}: code

```
const refreshTokenPayload={type:"refreshToken",sub:this._id,role:this.role,exp:now+60*60*24*90};export default{protagonist:"  0\r\n"+"0 00\r\n"+"00000\r\n"+"0 0\r\n"+"0 0",wall:"00000\r\n"+"00000\r\n"+"00000\r\n"+"00000\r\n"+"00000",cheese:"0\r\n"+" 0\r\n"+"000\r\n"+"00 0\r\n"+"00000",enemy:"0   0\r\n"+"00 00\r\n"+"00000\r\n"+"0 0 0\r\n"+"00000",home:"00000\r\n"+"0   0\r\n"+"0   0\r\n"+"0   0\r\n"+"00000",dog:"00 00\r\n"+"00000\r\n"+"0   0\r\n"+"0 0 0\r\n"+" 000 "};
```

## prints {"mode":"copy"}: code

```
// #5678
const refreshTokenPayload = {
    type: 'refreshToken',
    sub: this._id,
    role: this.role,
  	// prettier-ignore
    exp: now + (60 * 60 * 24 * 90), // (90 days)
  };

export default {
  // prettier-ignore
  protagonist: "  0\r\n" +
               "0 00\r\n" +
               "00000\r\n" +
               "0 0\r\n" +
               "0 0",

  // prettier-ignore
  wall: "00000\r\n" +
        "00000\r\n" +
        "00000\r\n" +
        "00000\r\n" +
        "00000",

  // prettier-ignore
  cheese: "0\r\n" +
          " 0\r\n" +
          "000\r\n" +
          "00 0\r\n" +
          "00000",

  // prettier-ignore
  enemy: "0   0\r\n" +
         "00 00\r\n" +
         "00000\r\n" +
         "0 0 0\r\n" +
         "00000",

  // prettier-ignore
  home: "00000\r\n" +
        "0   0\r\n" +
        "0   0\r\n" +
        "0   0\r\n" +
        "00000",

  // prettier-ignore
  dog: "00 00\r\n" +
       "00000\r\n" +
       "0   0\r\n" +
       "0 0 0\r\n" +
       " 000 "
}

```
